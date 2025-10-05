// ----------------------------------------------- [START LIBRARY] ----------------------------------------------- //
const express = require("express");
const app = express();
const path = require("path");
const createCsvWriter = require("csv-writer").createObjectCsvWriter;
const fs = require("fs");

const mongoose = require("mongoose");

let bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");
// ----------------------------------------------- [ENDED LIBRARY] ----------------------------------------------- //
// ----------------------------------------------- [START APP.USE] ----------------------------------------------- //
app.use(
  bodyParser.json({
    limit: "50mb",
  })
);
app.use(cookieParser()); // create cookie and attach cookie
app.use(express.json());
app.use(cors()); // fix cors origin error
app.use(morgan("common"));
dotenv.config();

mongoose.set("strictQuery", false);
// DATABASE
mongoose.connect("mongodb://localhost:27017/home")
  .then(() => console.log(200, "Successfully --> Database"))

// ----------------------------------------------- [ENDED APP.USE] ----------------------------------------------- //
// ----------------------------------------------- [START ROUTES] ------------------------------------------------ //


const socketRouter = require("./router/socketRouter");
const switchRouter = require("./router/switchRouter");
const airconRouter = require("./router/airconRouter");
const deviceRouter = require("./router/deviceRouter");

const authRouter = require("./router/authRouter");
const userRouter = require("./router/userRouter");


app.use("/", socketRouter);
app.use("/", switchRouter);
app.use("/", airconRouter);
app.use("/", deviceRouter);

app.use("/auth", authRouter);
app.use("/", userRouter);

// ----------------------------------------------- [ENDED ROUTES] ------------------------------------------------ //

let timeRun = 0;

setInterval(() => {
  timeRun += 1;
  console.log("================================================");
  console.log("");
  console.log("TIME RUN SERVER: ", timeRun, " HOURS");
  console.log("");
  console.log("================================================");
}, 3600000);

// ----------------------------------------------- [GATEWAY PROCESSING] ------------------------------------------------ //
const {

  Switch,
  Socket,
  Aircon,
  
} = require("./model/model");

const eventsModule = require("events");

const config = require("./config").config;
const SerialPort = require("serialport").SerialPort;
const portHome = new SerialPort({
  path: config.serial.port,
  baudRate: config.serial.baud,
});

const slip = require("slip");
const decoder = new slip.Decoder({});

const checkDiff = require("./function/checkDiff");
const autoAdd = require("./function/autoAdd");
const autoUpdate = require("./function/autoUpdate");

var deviceElement = {}; // mảng các thiết bị đang có trong gateway
var device_string = "";
var device_array = []
//var deviceElement_lasttimesend = {};
var arrObjectFromGatewayForAdd = []; // mảng các thiết bị để add (từ deviceElement) tồn tại unique

// hàm tìm mảng _id thiết bị đang có trong Phong trong
let findDeviceOfEmptyRoom = async () => {
  try {
    const arrIdDeviceOfEmptyRoom = [];

    const emptyRoom = await Room.findById("Phong trong");

    // for (let i = 0; i < emptyRoom.locks.length; i++) {
    // 	await arrIdDeviceOfEmptyRoom.push(emptyRoom.locks[i]);
    // }

    // for (let i = 0; i < emptyRoom.sockets.length; i++) {
    // 	await arrIdDeviceOfEmptyRoom.push(emptyRoom.sockets[i]);
    // }

    // for (let i = 0; i < emptyRoom.switches.length; i++) {
    // 	await arrIdDeviceOfEmptyRoom.push(emptyRoom.switches[i]);
    // }

    for (let i = 0; i < emptyRoom.rolldoors.length; i++) {
      await arrIdDeviceOfEmptyRoom.push(emptyRoom.rolldoors[i]);
    }

    // for (let i = 0; i < emptyRoom.aircons.length; i++) {
    // 	await arrIdDeviceOfEmptyRoom.push(emptyRoom.aircons[i]);
    // }

    // for (let i = 0; i < emptyRoom.inductions.length; i++) {
    // 	await arrIdDeviceOfEmptyRoom.push(emptyRoom.inductions[i]);
    // }
    return arrIdDeviceOfEmptyRoom;
  } catch (error) {
    return error;
  }
};

// đọc dữ liệu từ gateway --> lấy được deviceElement
portHome.on("data", (dataCatch) => {
  try {
    // ---------------------------------------------------------------------- //
    dataFromNode = decoder.decode(dataCatch);
   

    if (dataFromNode) {

  
      const receiveTime = Date.now();

  

      var dataObjectStr = String.fromCharCode.apply(null, dataFromNode);
      console.log(300,dataObjectStr)
      var dataObjectParseLevel1 = JSON.parse(dataObjectStr);
      var dataObjectParse = JSON.parse(dataObjectParseLevel1.topic);
      device_string = JSON.stringify(dataObjectParse)
      console.log(device_string)
      if (dataObjectParse._id) {
       
        if (deviceElement[dataObjectParse._id] === undefined) {
          console.log("chưa có, khởi tạo dữ liệu mới")
          deviceElement[dataObjectParse._id] = {}; 
        }
        if (device_string !== JSON.stringify(deviceElement[dataObjectParse._id])) {
          console.log("khacccc")
          deviceElement[dataObjectParse._id] = dataObjectParse
          device_array.push(deviceElement[dataObjectParse._id])
                       const receiveTime1 = new Date();
      console.log("Thời gian nhận dữ liệu:", receiveTime1.toLocaleString());
        }
        else {
          console.log("giongggg")
 
        }
      }
      ///
    } else {
      // chỗ này đáng lẽ là log ra trạng thái thiết bị đang offline
    }
  } catch (error) {
    return console.log(
      404,
      `.............................................................................`
    );
  }
})

// gửi dữ liệu xuống gateway
const sendDataToGateway = async (payload) => {
  try {
    dataPayload = JSON.parse(payload);
  } catch (e) {
    dataPayload = payload;
  }

  // GÁN GIÁ TRỊ CHO DATA
  let data = {
    payload: dataPayload,
  };

  let strData = JSON.stringify(data);
  
  console.log("Send to Gateway:", strData);
  // print(data)
  await portHome.write(strData + "\n");
  portHome.drain();
};

//thoi gian lap
setInterval(async () => {

  const data = device_array.shift();
  // Nếu có dữ liệu
  if (data) {
 
    await autoUpdate(data);
  }
}, 600);

// ----------------------------------------------- [WEBSOCKET PROCESSING] ------------------------------------------------ //

const WebSocket = require("ws");
const port = 1901; 
const serverSocket = new WebSocket.Server({ port });
//const makeIMG = require('./function/makeImage');

let connectedClients = [];


serverSocket.on("connection", (ws, req) => {
  console.log(1000, "[CONNECTION]");
  connectedClients.push(ws);
  //console.log(connectedClients);

  ws.on("message", (data) => {
    console.log("[APP --> GATEWAY --> CONTROL DEVICES]");
    //deviceElement = JSON.parse(data);
    //console.log(deviceElement);
    sendDataToGateway(data);

  });

  ws.on("close", () => {
    console.log(1000, "[CLOSE]: LOST ONE CLIENT");
  });
});

app.use(express.static(__dirname + "/public"));
app.get("/client", (req, res) =>
  res.sendFile(path.resolve(__dirname, "./client.html"))
);
app.get("/disconnect", (req, res) =>
  res.sendFile(__dirname + "/public/disconnect.html")
);

app.get("/", (req, res) => {
  res.send("OK SERVER RUNNING");
});


app.listen(1601, () => {
  console.log(200, `Server on http://localhost:1601`);
});
// ----------------------------------------------- [GATEWAY PROCESSING] ------------------------------------------------ //




// // [NOTE ***]
// 16000 visit/day

// 10 devices - 1 lần update - 10 request - 5s
// 5s = 10 request
// 60s = 120 request
// 60p = 120 x 60 = 720 request
// 24h = 720 x 24 = 17280 request
// nếu 15s feedback 1 lần thì 17280 / 3 = 5760

// giải pháp :
// 1 là tăng thời gian feedback lên 10-15s
// 2 websocket - socket io
// 3 dùng api để kích hoạt
// 4 viết function check sự thay đổi giữa object.status trong database và object.status hiện tại nếu có thay đổi thì update để feedback
