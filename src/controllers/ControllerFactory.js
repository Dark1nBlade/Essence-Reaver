const CiscoController = require('./CiscoController');
const VeloCloudController = require('./VeloCloudController');

class ControllerFactory {
  static getController(vendor) {
    switch (vendor.toLowerCase()) {
      case 'cisco':
        return new CiscoController();
      case 'velocloud':
        return new VeloCloudController();
      default:
        throw new Error(`Unsupported vendor: ${vendor}`);
    }
  }
}

module.exports = ControllerFactory;
