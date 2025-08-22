const fs = require('fs');

// Function to convert a number from any base to decimal
function convertFromBase(value, base) {
    return BigInt(parseInt(value, base));
}

// Lagrange interpolation to find f(0) which is the secret
function lagrangeInterpolation(points) {
    const n = points.length;
    let result = BigInt(0);
    
    for (let i = 0; i < n; i++) {
        let term = points[i].y;
        
        for (let j = 0; j < n; j++) {
            if (i !== j) {
                // Calculate (0 - x_j) / (x_i - x_j)
                // Since we want f(0), numerator is (0 - x_j) = -x_j
                const numerator = -points[j].x;
                const denominator = points[i].x - points[j].x;
                term = term * BigInt(numerator) / BigInt(denominator);
            }
        }
        
        result += term;
    }
    
    return result;
}

// Main function to solve the secret sharing problem
function solveSecretSharing(filename) {
    try {
        // Read JSON file
        const data = JSON.parse(fs.readFileSync(filename, 'utf8'));
        
        const n = data.keys.n;
        const k = data.keys.k;
        
        console.log(n = ${n}, k = ${k});
        
        // Parse and decode points
        const points = [];
        
        for (let i = 1; i <= n; i++) {
            if (data[i.toString()]) {
                const x = BigInt(i);
                const base = parseInt(data[i.toString()].base);
                const encodedValue = data[i.toString()].value;
                
                // Decode y value from given base to decimal
                const y = convertFromBase(encodedValue, base);
                
                points.push({ x: x, y: y });
                console.log(Point ${i}: x = ${x}, y = ${y} (decoded from base ${base}));
            }
        }
        
        // We only need k points for interpolation
        const selectedPoints = points.slice(0, k);
        console.log(Using first ${k} points for interpolation...);
        
        // Find the secret using Lagrange interpolation
        const secret = lagrangeInterpolation(selectedPoints);
        
        console.log(\nSecret (constant term c): ${secret});
        return secret;
        
    } catch (error) {
        console.error('Error:', error.message);
    }
}

// Create test case files
const testCase1 = {
    "keys": {
        "n": 4,
        "k": 3
    },
    "1": {
        "base": "10",
        "value": "4"
    },
    "2": {
        "base": "2",
        "value": "111"
    },
    "3": {
        "base": "10",
        "value": "12"
    },
    "6": {
        "base": "4",
        "value": "213"
    }
};

const testCase2 = {
    "keys": {
        "n": 10,
        "k": 7
    },
    "1": {
        "base": "6",
        "value": "13444211440455345511"
    },
    "2": {
        "base": "15",
        "value": "aed7015a346d63"
    },
    "3": {
        "base": "15",
        "value": "6aeeb69631c227c"
    },
    "4": {
        "base": "16",
        "value": "e1b5e05623d881f"
    },
    "5": {
        "base": "8",
        "value": "316034514573652620673"
    },
    "6": {
        "base": "3",
        "value": "2122212201122002221120200210011020220200"
    },
    "7": {
        "base": "3",
        "value": "20120221122211000100210021102001201112121"
    },
    "8": {
        "base": "6",
        "value": "20220554335330240002224253"
    },
    "9": {
        "base": "12",
        "value": "45153788322a1255483"
    },
    "10": {
        "base": "7",
        "value": "1101613130313526312514143"
    }
};

// Write test cases to files
fs.writeFileSync('testcase1.json', JSON.stringify(testCase1, null, 2));
fs.writeFileSync('testcase2.json', JSON.stringify(testCase2, null, 2));

// Solve both test cases
console.log('=== Test Case 1 ===');
solveSecretSharing('testcase1.json');

console.log('\n=== Test Case 2 ===');
solveSecretSharing('testcase2.json');