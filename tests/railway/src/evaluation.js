/**
 * Railway Testbed — Outcome Evaluation
 *
 * This is DOMAIN‑SPECIFIC logic.
 *
 * It judges which councillors contributed to a successful railway planning outcome.
 *
 * This evaluation object is then passed into Edencell Core's updateReputation().
 */

/**
 * Evaluate the result of a railway planning decision
 * @param {Object} scenario
 * @param {string} chosenOption
 * @param {Object} realWorldResult
 * @returns {Object} evaluation — { supportedKeys: string[] }
 */
export function evaluateRailwayOutcome(scenario, chosenOption, realWorldResult) {
    const supportedKeys = [];

    // Solon: if the chosen option was one of the possibilities that Solon generated
    if (realWorldResult.optionWasViable) {
        supportedKeys.push('solon');
    }

    // Lumen: if the decision improved service to underserved communities
    if (realWorldResult.underservedCommunityBenefit > 0.6) {
        supportedKeys.push('lumen');
    }

    // Vertex: if network capacity, reliability, or long‑term value improved
    if (realWorldResult.networkValue > 0.6) {
        supportedKeys.push('vertex');
    }

    // Prism: if we avoided repeating a known historical mistake
    if (realWorldResult.avoidedPastFailure) {
        supportedKeys.push('prism');
    }

    // Ripple: if competing priorities were successfully balanced
    if (realWorldResult.balanceScore > 0.6) {
        supportedKeys.push('ripple');
    }

    return {
        supportedKeys
    };
}
