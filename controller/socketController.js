const { Room, Socket } = require('../model/model');
// const setupDate = require('../1');
// const sendDataToGateway = require('../indexgate');

// const serverSendDataToGateWay = require('../function/serverSendGateway');

// const eventsModule = require('events');
// const config = require('../config').config;
// const SerialPort = require('serialport').SerialPort;
// const port = new SerialPort({ path: config.serial.port2, baudRate: config.serial.baud });

// const slip = require('slip');

// const sendDataToGateway = require('../index');

const socketCtr = {
	// [POST]
	addSocket: async (req, res) => {
		try {
			const newSocket = new Socket(req.body);
			const savedSocket = await newSocket.save();

			if (req.body.room) {
				const room = await Room.findById(req.body.room);
				if (room != null) {
					await room.updateOne({ $push: { socketes: savedSocket._id } });
				} else {
					savedSocket.room = 'Phòng trống';
					await savedSocket.save();
				}
			}

			res.status(200).json(savedSocket);
		} catch (error) {
			res.status(500).json(error);
		}
	},

	// [GET]
	getSocket: async (req, res) => {
		try {
			const socketes = await Socket.findById(req.params.id);

			res.status(200).json(socketes);
		} catch (error) {
			res.status(500).json(error);
		}
	},

	// [GET]
	getallSocket: async (req, res) => {
		try {
			const socketes = await Socket.find();
			res.status(200).json(socketes);
		} catch (error) {
			res.status(500).json(error);
		}
	},

	// [PUT]
	updateSocket: async (req, res) => {
		try {
			const socketes = await Socket.findById(req.params.id);
			console.log(req.body);
			// console.log(socketes);
			// sendDataToGateway(req.body);

			// ---------- || ---------- || ---------- //

			// TH : trong body có thông tin của room
			if (req.body.room) {
				const room = await Room.findById(req.body.room);

				// TH : thông tin room sai
				if (room == null) {
					return res.status(404).json('Room không tồn tại');
				}
				// TH : thông tin room đúng
				else {
					// TH : đổi room cho thiết bị
					if (socketes.room != req.body.room) {
						await Room.updateMany(
							{ socketes: socketes._id },
							{ $pull: { socketes: socketes._id } }
						);

						await room.updateOne({ $push: { socketes: socketes._id } });

						socketes.room = req.body.room;
						await socketes.save();

						console.log('Đổi room thành công');

						// [UPDATE] : trong DB
						await socketes.updateOne({
							$set: req.body,
						});

						// [UPDATE] : đổ dữ liệu về cho gateway
						return res.status(200).json('update successfully !');
					}

					// TH : không đổi room
					else {
						await socketes.updateOne({
							$set: req.body,
						});

						return res.status(200).json('update successfully !');
					}
				}
			}
			// TH : trong body không có thông tin của room
			else {
				await socketes.updateOne({
					$set: req.body,
				});
				return res.status(200).json('update successfully !');

				// Timer
				// nếu có timer thì hết timer mới trả về kết quả
				// if (req.body.timer) {
				// 	setTimeout(async () => {
				// 		console.log('Có timer');
				// 		req.body.timer = 0;
				// 		await socketes.updateOne({
				// 			$set: req.body,
				// 		});
				// 		const socketes2 = await Socket.findById(req.params.id);
				// 		res.status(200).json(socketes2.status);
				// 	}, req.body.timer);
				// } else {
				// 	console.log('Không có timer');
				// 	await socketes.updateOne({
				// 		$set: req.body,
				// 	});
				// 	const socketes2 = await Socket.findById(req.params.id);
				// 	//sendDataToGateway(socketes2);
				// 	res.status(200).json(socketes2.status);
				// }
			}
		} catch (error) {
			return res.status(500).json(error);
		}
	},

	// [DELETE]
	deleteSocket: async (req, res) => {
		try {
			await Room.updateMany(
				{ socketes: req.params.id },
				{ $pull: { socketes: req.params.id } }
			);

			await Socket.findByIdAndDelete(req.params.id);

			res.status(200).json('Delete successfully !');
		} catch (error) {
			res.status(500).json(error);
		}
	},

	// updateSocketFollowCalendar: async (req, res) => {
	// 	try {
	// 		const arrayIdSocketes = req.body.arraySocket;
	// 		const arrayInput = req.body.arrayDay;
	// 		const hourInput = req.body.hour;
	// 		const minuteInput = req.body.minute;
	// 		const milisInput = req.body.milis;

	// 		const arraySocketes = [];

	// 		for (let i = 0; i < arrayIdSocketes.length; i++) {
	// 			const socketes = await Socket.findById(arrayIdSocketes[i]);
	// 			arraySocketes.push(socketes);
	// 		}

	// 		let str = setupDate(arrayInput, hourInput, minuteInput, milisInput);

	// 		res.status(200).json(str);
	// 	} catch (error) {
	// 		res.status(500).json(error);
	// 	}
	// },

	// updateSocket1: async (req, res) => {
	// 	try {
	// 		// tìm socket
	// 		const socketes = await Socket.findById('s1');
	// 		var obj = {
	// 			_id: 's1',
	// 			name: 'Công tắc extra',
	// 			typeDevice: 'Socket',
	// 			status: {
	// 				button1: true,
	// 				button2: true,
	// 				both: true,
	// 			},
	// 		};
	// 		await socketes.updateOne({
	// 			$set: obj,
	// 		});

	// 		res.status(200).json('success');
	// 	} catch (error) {
	// 		res.status(500).json(error);
	// 	}
	// },
};

module.exports = socketCtr;
