const mongoose = require('mongoose');

const switchSchema = new mongoose.Schema({
	// nodeId
	_id: {
		type: Number,
		required: true,
		
	},
	name: {
		type: String,
		default: 'switch',
	},
	typeDevice: {
		type: String,
		required: true,
	},
	status: {
		button1: { type: Boolean, default: false },
		button2: { type: Boolean, default: false },
		// both: { type: Boolean, default: false },
	},
	room: {
		type: String,
		ref: 'Room',
	},
});
const socketSchema = new mongoose.Schema({
	// nodeId
	_id: {
		type: Number,
		required: true,
		
	},
	name: {
		type: String,
		default: 'Socket',
	},
	typeDevice: {
		type: String,
		required: true,
	},
	status: {
		button1: { type: Boolean, default: false },
		button2: { type: Boolean, default: false },
		// both: { type: Boolean, default: false },
	},
	room: {
		type: String,
		ref: 'Room',
	},
});

const airconSchema = new mongoose.Schema({
	_id: {
		type: Number,
		required: true,
	},
	name: {
		type: String,
		default: 'Aircon',
	},
	typeDevice: {
		type: String,
		required: true,
	},
	status: {
		on: { type: Boolean, default: false },
		brand: String,
		mode: Number,
		// mode: { type: String, default: 'fan' },
		fanSpeed: Number,
		temp: Number,
		// temp_room: Number,
		// humid: Number,
		swing: { type: Boolean, default: false },
	},
	room: {
		type: String,
		ref: 'Room',
	},
});



let Switch = mongoose.model('Switch', switchSchema);
let Socket = mongoose.model('Socket', socketSchema);
let Aircon = mongoose.model('Aircon', airconSchema);


module.exports = { Switch,Socket, Aircon };
