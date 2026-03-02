// Engineering Calculators & Tools Module

const calculators = {
    // Beam Deflection Calculator
    beamDeflection: {
        name: 'Beam Deflection Calculator',
        description: 'Calculate deflection for simply supported beams',
        inputs: [
            { label: 'Load (kN)', id: 'load', type: 'number', placeholder: '20' },
            { label: 'Span Length (m)', id: 'span', type: 'number', placeholder: '5' },
            { label: 'E (MPa)', id: 'modulus', type: 'number', placeholder: '30000', value: '30000' },
            { label: 'Moment of Inertia (mm⁴)', id: 'inertia', type: 'number', placeholder: '500000000' }
        ],
        calculate: (inputs) => {
            const P = inputs.load * 1000; // Convert to N
            const L = inputs.span * 1000; // Convert to mm
            const E = inputs.modulus; // MPa
            const I = inputs.inertia; // mm^4
            
            // Simply supported beam: Δ = (P × L³) / (48 × E × I)
            const deflection = (P * Math.pow(L, 3)) / (48 * E * I);
            const deflectionMM = deflection;
            const deflectionAllowable = L / 240; // L/240 standard limit
            const status = deflectionMM < deflectionAllowable ? '✓ Safe' : '✗ Exceeds limit';
            
            return {
                result: `${deflectionMM.toFixed(2)} mm`,
                allowable: `${deflectionAllowable.toFixed(2)} mm`,
                status: status,
                ratio: `L/${(L / deflectionMM).toFixed(0)}`
            };
        }
    },

    // Foundation Settlement Calculator
    settlementCalc: {
        name: 'Foundation Settlement Calculator',
        description: 'Estimate settlement using Terzaghi\'s formula',
        inputs: [
            { label: 'Applied Pressure (kN/m²)', id: 'pressure', type: 'number', placeholder: '150' },
            { label: 'Width of Footing (m)', id: 'width', type: 'number', placeholder: '1.5' },
            { label: 'Depth (m)', id: 'depth', type: 'number', placeholder: '1.0' },
            { label: 'Compression Index (Cc)', id: 'cc', type: 'number', placeholder: '0.25' },
            { label: 'Initial Void Ratio (e0)', id: 'e0', type: 'number', placeholder: '0.8' },
            { label: 'Height of Layer (m)', id: 'h', type: 'number', placeholder: '3' }
        ],
        calculate: (inputs) => {
            const p0 = inputs.pressure;
            const pf = inputs.pressure;
            const Cc = inputs.cc;
            const e0 = inputs.e0;
            const H = inputs.h * 1000; // Convert to mm
            
            // Settlement: S = (Cc × H / (1 + e0)) × log10(pf/p0)
            // Simplified for single increment
            const settlement = (Cc * H / (1 + e0)) * Math.log10((p0 + pf) / p0);
            const allowable = 50; // 50mm typical limit
            const status = settlement < allowable ? '✓ Safe' : '⚠ Monitor';
            
            return {
                result: `${settlement.toFixed(1)} mm`,
                allowable: `${allowable} mm`,
                status: status,
                percentage: `${((settlement / allowable) * 100).toFixed(1)}% of limit`
            };
        }
    },

    // Concrete Mix Design
    concreteMix: {
        name: 'Concrete Mix Calculator',
        description: 'Calculate material quantities for concrete mix',
        inputs: [
            { label: 'Target Strength (MPa)', id: 'strength', type: 'number', placeholder: '25', value: '25' },
            { label: 'Water-Cement Ratio', id: 'wcRatio', type: 'number', placeholder: '0.5', step: '0.05' },
            { label: 'Concrete Volume (m³)', id: 'volume', type: 'number', placeholder: '1', value: '1' },
            { label: 'Aggregate Size (mm)', id: 'agg', type: 'number', placeholder: '20' }
        ],
        calculate: (inputs) => {
            const volume = inputs.volume * 1000; // Convert to liters
            const wcRatio = inputs.wcRatio;
            
            // IS 456:2000 method
            const cement = (volume * 300) / 1000; // kg (assuming 300 kg/m³ for M25)
            const water = cement * wcRatio;
            const sand = (volume * 500) / 1000; // kg
            const aggregate = (volume * 1200) / 1000; // kg
            
            return {
                cement: `${cement.toFixed(1)} kg`,
                water: `${water.toFixed(1)} liters`,
                sand: `${sand.toFixed(1)} kg`,
                aggregate: `${aggregate.toFixed(1)} kg`,
                ratio: `1:${(sand / cement).toFixed(2)}:${(aggregate / cement).toFixed(2)}`,
                slump: 'Target: 75-150 mm'
            };
        }
    },

    // Load Distribution Calculation
    loadDistribution: {
        name: 'Load Distribution Calculator',
        description: 'Calculate reactions for simply supported beams',
        inputs: [
            { label: 'Load (kN)', id: 'load', type: 'number', placeholder: '30' },
            { label: 'Distance from Left (m)', id: 'distance', type: 'number', placeholder: '2' },
            { label: 'Total Span (m)', id: 'span', type: 'number', placeholder: '5' }
        ],
        calculate: (inputs) => {
            const P = inputs.load;
            const a = inputs.distance;
            const L = inputs.span;
            const b = L - a;
            
            const Ra = (P * b) / L;
            const Rb = (P * a) / L;
            const maxMoment = Ra * a;
            
            return {
                leftReaction: `${Ra.toFixed(2)} kN`,
                rightReaction: `${Rb.toFixed(2)} kN`,
                maxMoment: `${maxMoment.toFixed(2)} kN-m`,
                sumReactions: `${(Ra + Rb).toFixed(2)} kN`,
                equilibrium: Math.abs((Ra + Rb) - P) < 0.01 ? '✓ Verified' : '✗ Check'
            };
        }
    },

    // Bearing Capacity Calculator
    bearingCapacity: {
        name: 'Bearing Capacity (Terzaghi)',
        description: 'Calculate ultimate bearing capacity',
        inputs: [
            { label: 'Cohesion c (kN/m²)', id: 'cohesion', type: 'number', placeholder: '25' },
            { label: 'Angle of friction φ (°)', id: 'friction', type: 'number', placeholder: '30' },
            { label: 'Unit weight γ (kN/m³)', id: 'density', type: 'number', placeholder: '18' },
            { label: 'Foundation Width (m)', id: 'width', type: 'number', placeholder: '1.5' },
            { label: 'Foundation Depth (m)', id: 'depth', type: 'number', placeholder: '1' }
        ],
        calculate: (inputs) => {
            const c = inputs.cohesion;
            const phi = inputs.friction * Math.PI / 180; // Convert to radians
            const gamma = inputs.density;
            const B = inputs.width;
            const Df = inputs.depth;
            
            // Bearing capacity factors
            const Nc = (Math.tan(phi) + Math.sqrt(1 + Math.pow(Math.tan(phi), 2))) * 
                       Math.exp(Math.PI * Math.tan(phi) - 4/3);
            const Nq = Math.exp(Math.PI * Math.tan(phi)) * Math.pow(Math.tan(Math.PI/4 + phi/2), 2);
            const Ng = 2 * (Nq - 1) * Math.tan(phi);
            
            // Ultimate bearing capacity
            const qult = (c * Nc) + (gamma * Df * Nq) + (0.5 * gamma * B * Ng);
            const safe = qult / 3; // Factor of safety = 3
            
            return {
                qult: `${qult.toFixed(2)} kN/m²`,
                safe: `${safe.toFixed(2)} kN/m²`,
                factors: `Nc=${Nc.toFixed(2)}, Nq=${Nq.toFixed(2)}, Ng=${Ng.toFixed(2)}`,
                safetyFactor: '3.0'
            };
        }
    },

    // Rebar Spacing Calculator
    rebarSpacing: {
        name: 'Rebar Spacing Calculator',
        description: 'Calculate rebar spacing for required reinforcement percentage',
        inputs: [
            { label: 'Member Width (mm)', id: 'width', type: 'number', placeholder: '300' },
            { label: 'Member Depth (mm)', id: 'depth', type: 'number', placeholder: '450' },
            { label: 'Required Steel %', id: 'percentage', type: 'number', placeholder: '0.5', step: '0.1' },
            { label: 'Bar Diameter (mm)', id: 'bardia', type: 'number', placeholder: '12' }
        ],
        calculate: (inputs) => {
            const width = inputs.width;
            const bardia = inputs.bardia;
            const percentage = inputs.percentage / 100;
            const grossArea = width * inputs.depth;
            const requiredArea = grossArea * percentage;
            const barArea = (Math.PI * Math.pow(bardia, 2)) / 4;
            const numBars = Math.ceil(requiredArea / barArea);
            const spacing = Math.floor(width / numBars);
            const maxSpacing = 3 * inputs.depth > 300 ? 300 : 3 * inputs.depth;
            const status = spacing <= maxSpacing ? '✓ OK' : '✗ Reduce spacing';
            
            return {
                requiredArea: `${requiredArea.toFixed(0)} mm²`,
                numBars: `${numBars} bars`,
                spacing: `${spacing} mm c/c`,
                maxAllowed: `${maxSpacing} mm`,
                status: status
            };
        }
    }
};

// Checklists Module
const checklists = {
    foundationWork: {
        name: 'Foundation Work Checklist',
        category: 'Construction',
        items: [
            '☐ Soil investigation report reviewed and approved',
            '☐ Foundation depth matches design (ground level marked)',
            '☐ Excavation completed to specified depth',
            '☐ Bearing surface clean (no loose soil)',
            '☐ Groundwater level checked and documented',
            '☐ Dewatering system in place if needed',
            '☐ Concrete design mix approved',
            '☐ Steel reinforcement grade verified (certificates)',
            '☐ Formwork adequately braced and supported',
            '☐ Concrete slump test passed',
            '☐ Reinforcement placement checked (spacing, cover)',
            '☐ Curing plan documented',
            '☐ Test cubes cast for 7 & 28-day strength',
            '☐ Settlement monitoring points established'
        ]
    },

    concretePouring: {
        name: 'Concrete Pouring Checklist',
        category: 'Construction',
        items: [
            '☐ Weather check (avoid rain, extreme heat)',
            '☐ Formwork cleaned and wetted',
            '☐ Concrete ready-mix ticket reviewed',
            '☐ Slump test conducted and recorded',
            '☐ Temperature of concrete > 5°C',
            '☐ Reinforcement in place and tied properly',
            '☐ Vibrator available and tested',
            '☐ Workers briefed on pouring procedure',
            '☐ Site access clear for concrete delivery',
            '☐ Concrete poured without segregation',
            '☐ Proper vibration applied (not excessive)',
            '☐ Surface finished level to design elevation',
            '☐ Curing started immediately (wet, covered)',
            '☐ Test cubes made and labeled',
            '☐ Pouring time and date recorded'
        ]
    },

    steelWork: {
        name: 'Steel Work Checklist',
        category: 'Construction',
        items: [
            '☐ Mill certificates reviewed for all steel',
            '☐ Steel surface cleaned of mill scale',
            '☐ Members aligned per structural drawing',
            '☐ Connections (bolts/welds) per spec',
            '☐ Bolts tightened to required torque',
            '☐ Weld visual inspection passed',
            '☐ Weld sample tested (tensile/bend)',
            '☐ Plumbness and level verified (±10mm)',
            '☐ Temporary bracing in place',
            '☐ Diagonal bracing for stability',
            '☐ Load testing performed if required',
            '☐ Paint/coating applied as specified',
            '☐ As-built drawings updated',
            '☐ Inspection sign-off obtained'
        ]
    },

    drainageWork: {
        name: 'Drainage System Checklist',
        category: 'Construction',
        items: [
            '☐ Pipe quality verified (certificates)',
            '☐ Pipe diameter matches design',
            '☐ Gradient/slope checked (1:100 sanitary, 1:300 storm)',
            '☐ Pipe bed prepared (100mm sand)',
            '☐ Pipes laid without kinks or damage',
            '☐ Joint sealant applied properly',
            '☐ Manhole locations match drawing',
            '☐ Manhole depth correct at invert level',
            '☐ Backfill material approved',
            '☐ Compaction performed in layers',
            '☐ Water test conducted (acceptable flow)',
            '☐ Openings protected during construction',
            '☐ Final flushing and cleaning completed',
            '☐ As-built pipe layout recorded'
        ]
    },

    formworkRemoval: {
        name: 'Formwork Removal Checklist',
        category: 'Construction',
        items: [
            '☐ Concrete strength > 75% design (test report)',
            '☐ Weather conditions suitable (temp > 5°C)',
            '☐ Formwork checked for cracks',
            '☐ Deflection within acceptable limits',
            '☐ Soffit props NOT removed (if required for load)',
            '☐ Beams checked for sagging',
            '☐ Columns checked for plumbness',
            '☐ Edge forms removed first',
            '☐ Soffit carefully removed (avoid shock)',
            '☐ Props adjusted/maintained until design strength',
            '☐ Concrete surface inspected for defects',
            '☐ Exposed reinforcement noted and resolved',
            '☐ Curing continued after formwork removal',
            '☐ Defects recorded in as-built report'
        ]
    },

    siteInspection: {
        name: 'Weekly Site Inspection Checklist',
        category: 'Supervision',
        items: [
            '☐ Safety compliance checked (PPE, barriers)',
            '☐ No unauthorized persons on site',
            '☐ Housekeeping and waste management adequate',
            '☐ Material storage proper (cement, steel, timber)',
            '☐ Material quality certifications present',
            '☐ Workmanship matches specifications',
            '☐ Progress matches program schedule',
            '☐ Equipment maintenance records reviewed',
            '☐ Quality test results reviewed and filed',
            '☐ Site drainage functional (no water pooling)',
            '☐ Scaffold condition safe and secure',
            '☐ Electrical installation safe and grounded',
            '☐ Incident/near-miss report reviewed',
            '☐ Minutes of site meeting recorded',
            '☐ Instructions to contractor clearly documented'
        ]
    },

    materialsReceival: {
        name: 'Materials Receiving Checklist',
        category: 'Quality Control',
        items: [
            '☐ Delivery challan checked against PO',
            '☐ Quantity verified (count/weight)',
            '☐ Quality certificates present',
            '☐ Manufacturing date within acceptable range',
            '☐ Visual inspection for damage (no dents, rust)',
            '☐ Dimensions/sizes match specifications',
            '☐ Batch/lot numbers recorded',
            '☐ Expiry date noted (cement, admixtures)',
            '☐ Material segregated and labeled',
            '☐ Storage location adequate (protected)',
            '☐ Stock register updated',
            '☐ Any defects reported immediately',
            '☐ Rejected material segregated',
            '☐ Receiving inspection sign-off'
        ]
    }
};

// Export for use in main app
window.calculators = calculators;
window.checklists = checklists;