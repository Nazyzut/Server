// const { House, Room, Rolldoor, Aircon, Induction, Doorbell, Lock,Switch,Socket } = require('../model/model');

// let autoUpdate = async (objectDevice) => {
// 	let updateLock = async (objectDevice) => {
// 		try {
// 			// console.log(200, 'ID Feedback Switch', objectDevice._id);
// 			const lockes = await Lock.findById(objectDevice._id);
// 			await lockes.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Lock');
// 		}
// 	};
// 	let updateSwitch = async (objectDevice) => {
// 		try {
// 			// console.log(200, 'ID Feedback Switch', objectDevice._id);
// 			const switches = await Switch.findById(objectDevice._id);
// 			await switches.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Switch');
// 		}
// 	};
// 	let updateSocket = async (objectDevice) => {
// 		try {
// 			// console.log(200, 'ID Feedback Switch', objectDevice._id);
// 			const sockets = await Socket.findById(objectDevice._id);
// 			await sockets.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Socket');
// 		}
// 	};
// 	// update ROLLDOOR
// 	let updateRolldoor = async (objectDevice) => {
// 		try {
// 			 //console.log(200, 'ID Feedback Rolldoor', objectDevice._id);
// 			const Rolldoors = await Rolldoor.findById(objectDevice._id);
// 			await Rolldoors.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Rooldoor');
// 		}
// 	};

// 	// UPDATE AIRCON
// 	let updateAircon = async (objectDevice) => {
// 		try {
// 			// console.log('ID Feedback Aircon', objectDevice._id);

// 			const aircons = await Aircon.findById(objectDevice._id);
// 			await aircons.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Aircon');
// 		}
// 	};

// 	// UPDATE INDUCTION
// 	let updateInduction = async (objectDevice) => {
// 		try {
// 			// console.log('ID Feedback Induction', objectDevice._id);

// 			const inductions = await Induction.findById(objectDevice._id);
// 			await inductions.updateOne({
// 				$set: objectDevice,
// 			});
// 		} catch (error) {
// 			console.log(400, 'Error Feedback Induction');
// 		}
// 	};

// 	for (var i = 0; i < objectDevice.length; i++) {
// 		const typeD = objectDevice[i].typeDevice;

// 		switch (typeD) {
// 			case 'Lock':
// 				updateLock(objectDevice[i]);
// 				break;
// 			case 'Switch':
// 				updateSwitch(objectDevice[i]);
// 				break;
// 			case 'Rolldoor':
// 				updateRolldoor(objectDevice[i]);
// 				break;
// 			case 'Socket':
// 				updateSocket(objectDevice[i]);
// 				break;
// 			case 'Aircon':
// 				updateAircon(objectDevice[i]);
// 				break;
// 			case 'Induction':
// 				updateInduction(objectDevice[i]);
// 				break;
// 			default:
// 				// console.log(500, 'Unknow Type Device For Feedback');
// 				break;
// 		}
// 	}
// };
// module.exports = autoUpdate;

const { House, Room, Aircon, Induction, Doorbell, Lock, Switch, Socket, Rolldoor } = require('../model/model');

let autoUpdate = async (objectDevice) => {
	let updateLock = async (objectDevice) => {
		try {

			// console.log(200, 'ID Feedback Switch', objectDevice._id);
			const lockes = await Lock.findById(objectDevice._id);

			await lockes.updateOne({
				$set: objectDevice,
			});
			//console.log("update lock")
		} catch (error) {
			//console.log(400, 'Error Feedback Lock');
			console.log("Add new lock to database")
			const newLock = new Lock(objectDevice);
			const savedLock = await newLock.save();

			if (objectDevice.room) {
				const room = await Room.findById(objectDevice.room);
				if (room != null) {
					await room.updateOne({ $push: { lockes: savedLock._id } });
				} else {
					savedLock.room = 'Phòng trống';
					await savedLock.save();
				}
			}
		}
	};
	let updateSwitch = async (objectDevice) => {
		try {
			// console.log(200, 'ID Feedback Switch', objectDevice._id);
			const switches = await Switch.findById(objectDevice._id);
			await switches.updateOne({
				$set: objectDevice,
			});
			//console.log("update switch successfully")
		} catch (error) {
			//console.log(400, 'Error Feedback Switch');
			console.log("Add new switch to database")
			const newSwitch = new Switch(objectDevice);
			const savedSwitch = await newSwitch.save();

			if (objectDevice.room) {
				const room = await Room.findById(objectDevice.room);
				if (room != null) {
					await room.updateOne({ $push: { switches: savedSwitch._id } });
				} else {
					savedSwitch.room = 'Phòng trống';
					await savedSwitch.save();
				}
			}
		}

	};
	let updateSocket = async (objectDevice) => {
		try {
			// console.log(200, 'ID Feedback Switch', objectDevice._id);
			const sockets = await Socket.findById(objectDevice._id);
			await sockets.updateOne({
				$set: objectDevice,
			});
			//console.log("update socket successfully")
		} catch (error) {
			//console.log(400, 'Error Feedback socket');
			console.log("Add new socket to database")
			const newSocket = new Socket(objectDevice);
			const savedSocket = await newSocket.save();

			if (objectDevice.room) {
				const room = await Room.findById(objectDevice.room);
				if (room != null) {
					await room.updateOne({ $push: { socketes: savedSocket._id } });
				} else {
					savedSocket.room = 'Phòng trống';
					await savedSocket.save();
				}
			}
		}
	};
	// update ROLLDOOR
	let updateRolldoor = async (objectDevice) => {
		try {
			// console.log(200, 'ID Feedback Rolldoor', objectDevice._id);
			const rolldoors = await Rolldoor.findById(objectDevice._id);
			await rolldoors.updateOne({
				$set: objectDevice,
			});
			//console.log("update gate successfully")
		} catch (error) {
			//console.log(400, 'Error Feedback rolldoor');
			console.log("Add new rolldoor to database")
			const newrolldoor = new Rolldoor(objectDevice);
			const savedrolldoor = await newrolldoor.save();

			if (objectDevice.room) {
				const room = await Room.findById(objectDevice.room);
				if (room != null) {
					await room.updateOne({ $push: { rolldoors: savedrolldoor._id } });
				} else {
					savedrolldoor.room = 'Phòng trống';
					await savedrolldoor.save();
				}
			}
		}
	};

	// UPDATE AIRCON
	let updateAircon = async (objectDevice) => {
		try {
			// console.log('ID Feedback Aircon', objectDevice._id);

			const aircons = await Aircon.findById(objectDevice._id);
			await aircons.updateOne({
				$set: objectDevice,
			});
			//console.log("update aircon successfully")
		} catch (error) {
			//console.log(400, 'Error Feedback Aircon');
			console.log("Add new aircon to database")
			const newAircon = new Aircon(objectDevice);
			const savedAircon = await newAircon.save();

			if (objectDevice.room) {
				const room = await Room.findById(objectDevice.room);
				if (room != null) {
					await room.updateOne({ $push: { aircons: savedAircon._id } });
				} else {
					savedAircon.room = 'Phòng trống';
					await savedAircon.save();
				}
			}
		}
	};

	// UPDATE INDUCTION
	let updateInduction = async (objectDevice) => {
		try {
			// console.log('ID Feedback Induction', objectDevice._id);

			const inductions = await Induction.findById(objectDevice._id);
			await inductions.updateOne({
				$set: objectDevice,
			});

		} catch (error) {
			console.log(400, 'Error Feedback Induction');
		}
	};

	const typeD = objectDevice.typeDevice;
	// console.log("-------------------------------------------")
	// console.log(typeD)
	// console.log("-------------------------------------------")
	switch (typeD) {
		case 'Lock':
			updateLock(objectDevice);
			break;
		case 'Switch':
			updateSwitch(objectDevice);
			break;
		case 'Rolldoor':
			updateRolldoor(objectDevice);
			break;
		case 'Socket':
			updateSocket(objectDevice);
			break;
		case 'Aircon':
			updateAircon(objectDevice);
			break;
		case 'Induction':
			updateInduction(objectDevice);
			break;
		default:
			console.log(500, 'Unknow Type Device For Feedback');
			break;
	}
}
	;
module.exports = autoUpdate;