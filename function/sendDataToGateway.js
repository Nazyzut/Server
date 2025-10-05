const SerialPort = require('serialport').SerialPort;
const portHome = new SerialPort({
	path: config.serial.port,
	baudRate: config.serial.baud,
});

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
	let dataSend = new Uint8Array(strData.length);

	for (let i = 0, j = strData.length; i < j; ++i) {
		dataSend[i] = strData.charCodeAt(i);
	}

	let packet = slip.encode(dataSend);

	await portHome.write(packet);
	portHome.drain();
};