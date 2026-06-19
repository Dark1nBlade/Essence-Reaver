class BaseController {
  constructor(name) {
    this.name = name;
  }

  async getDevices() {
    throw new Error('Method not implemented');
  }

  async applyConfig(deviceId, config) {
    throw new Error('Method not implemented');
  }

  async getStatus(deviceId) {
    throw new Error('Method not implemented');
  }
}

module.exports = BaseController;
