class ZTP {
  static async onboard(deviceId, vendor) {
    console.log(`Onboarding ${deviceId} (${vendor}) via ZTP...`);
    return { success: true, deviceId };
  }
}

module.exports = ZTP;
