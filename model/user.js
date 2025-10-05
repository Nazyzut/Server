const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			minlength: 1,
			maxlength: 20,
			unique: true,
			required: true,
		},
		email: {
			type: String,
			minlength: 5,
			maxlength: 50,
			unique: true,
			required: true,
		},
		password: {
			type: String,
			minlength: 1,
			required: true,
		},
		role: {
			type: String,
			default: 'Basic',
		},
		// longToken: {
		// 	type: [String],
		// },
	},
	{ timestamps: true }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
