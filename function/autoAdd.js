const { Aircon,Socket, Switch } = require('../model/model');

/*|======================================================================================| 
	| gatewayCtr : để ta khởi tạo các thiết bị ban đầu (các node) đang kết nối với gateway |
	|======================================================================================|*/

let autoAdd = async (arrayDevice) => {

	let addRolldoor = async (arrayDevice) => {
		const newRolldoor = new Rolldoor(arrayDevice[i]);
		const saveRolldoor = await newRolldoor.save();
		if (newRolldoor.room) {
			const host = await Room.findById(newRolldoor.room);
			await host.updateOne({ $push: { rolldoors: saveRolldoor._id } });
			console.log(200, 'Save Rolldoor ID:', saveRolldoor._id);
		}
	};
	// let addLock = async (arrayDevice) => {
	// 	const newLock= new Lock(arrayDevice[i]);
	// 	const saveLock = await newLock.save();
	// 	if (newLock.room) {
	// 		const host = await Room.findById(newLock.room);
	// 		await host.updateOne({ $push: { lockes: saveLock._id } });
	// 		console.log(200, 'Save Lock ID:', saveLock._id);
	// 	}
	// };
	// let addSocket = async (arrayDevice) => {
	// 	const newSocket = new Socket(arrayDevice[i]);
	// 	const saveSocket = await newSocket.save();
	// 	if (newSocket.room) {
	// 		const host = await Room.findById(newSocket.room);
	// 		await host.updateOne({ $push: { socketes: saveSocket._id } });
	// 		console.log(200, 'Save Socket ID:', saveSocket._id);
	// 	}
	// };

	// let addSwitch = async (arrayDevice) => {
	// 	const newSwitch = new Switch(arrayDevice[i]);
	// 	const saveSwitch = await newSwitch.save();
	// 	if (newSwitch.room) {
	// 		const host = await Room.findById(newSwitch.room);
	// 		await host.updateOne({ $push: { switches: saveSwitch._id } });
	// 		console.log(200, 'Save Switch ID:', saveSwitch._id);
	// 	}
	// };

	// let addAircon = async (arrayDevice) => {
	// 	const newAircon = new Aircon(arrayDevice[i]);
	// 	const savedAircon = await newAircon.save();
	// 	if (newAircon.room) {
	// 		const host = await Room.findById(newAircon.room);
	// 		await host.updateOne({ $push: { aircons: savedAircon._id } });
	// 		console.log(200, 'Save Aircon ID:', savedAircon._id);
	// 	}
	// };

	

	// let addInduction = async (arrayDevice) => {
	// 	const newInduction = new Induction(arrayDevice[i]);
	// 	const saveInduction = await newInduction.save();
	// 	if (newInduction.room) {
	// 		const host = await Room.findById(newInduction.room);
	// 		await host.updateOne({ $push: { inductions: saveInduction._id } });
	// 		console.log(200, 'Save Induction ID:', saveInduction._id);
	// 	}
	// };

	for (var i = 0; i < arrayDevice.length; i++) {
		const typeD = arrayDevice[i].typeDevice;

		switch (typeD) {
			case 'Rolldoor':
				addRolldoor(arrayDevice);
				break;
			// case 'Lock':
			// 	addLock(arrayDevice);
			// 	break;
			// case 'Socket':
			// 	addSocket(arrayDevice);
			// 	break;
			// case 'Switch':
			// 	addSwitch(arrayDevice);
			// 	break;
			// case 'Socket':
			// 	addSwitch(arrayDevice);
			// 	break;
			// case 'Aircon':
			// 	addAircon(arrayDevice);
			// 	break;
			// case 'Induction':
			// 	addInduction(arrayDevice);
			// 	break;
			default:
				console.log(500, 'Unkow Type Devices For Add');
				break;
		}
	}
};
module.exports = autoAdd;
