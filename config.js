var config = {};
config.serial = {};
config.serial.port = 'COM4';
config.serial.port2 =  'COM4';
// config.serial.port = process.env.MESH_SERIAL_PORT || "/dev/ttyUSB1";
// config.serial.port2 = process.env.MESH_SERIAL_PORT || "/dev/ttyUSB1";
config.serial.baud = process.env.MESH_SERIAL_BAUD || 115200;
exports.config = config;
