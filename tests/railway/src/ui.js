import { createCouncil } from '../../../core/council.js';
import { determineOutcome } from '../../../core/voting.js';
import { updateReputation } from '../../../core/reputation.js';
import { evaluateRailwayOutcome } from './evaluation.js';

let council = createCouncil();

function renderCouncillors() {
    const container = document.getElementById('councillorList');
    container.innerHTML = '';

    council.forEach(c => {
        container.innerHTML += `
        <div class="councillor">
            <strong>${c.emoji} ${c.name}</strong><br/>
            Weight: ${c.weight.toFixed(3)}<br/>
            Supported: ${c.performance.supported} / ${c.performance.total}
        </div>`;
    });
}

document.getElementById('runSimulationBtn').onclick = function() {
    // Councillor votes for this scenario
    council = council.map(c => {
        if(c.key === 'lumen') return { ...c, vote: 'limited_seasonal' };
        if(c.key === 'vertex') return { ...c, vote: 'do_not_reopen' };
        return { ...c, vote: 'limited_seasonal' };
    });

    const outcome = determineOutcome(council);

    const realWorldResult = {
        optionWasViable: true,
        underservedCommunityBenefit: 0.72,
        networkValue: 0.41,
        avoidedPastFailure: true,
        balanceScore: 0.65
    };

    const evaluation = evaluateRailwayOutcome(null, outcome, realWorldResult);
    council = updateReputation(council, evaluation);

    document.getElementById('simulationResult').innerHTML = `
        <strong>Chosen Option:</strong> Limited Seasonal Reopening<br/>
        <strong>Supported Councillors:</strong> ${evaluation.supportedKeys.join(', ')}
    `;

    renderCouncillors();
};

renderCouncillors();
