class PolicyEngine {
  constructor() {
    this.policies = [];
  }

  addPolicy(policy) {
    this.policies.push(policy);
  }

  evaluate(traffic) {
    return this.policies.find(p => p.appCategory === traffic.appCategory);
  }
}

module.exports = PolicyEngine;
