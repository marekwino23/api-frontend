document.getElementById("runBtn").addEventListener("click", runTests);
const API_URL = "https://api-backend-5zar.onrender.com/get-tested-articles";

async function runTests() {
    const resultDiv = document.getElementById("result");
    const summaryDiv = document.getElementById("summary");

    resultDiv.innerHTML = "Running tests...";

    try {
        const { response, data, responseTime } = await fetchAdverts();

        const tests = createTests(response, data, responseTime);

        renderSummary(summaryDiv, tests, responseTime);

        renderTests(resultDiv, tests);

    } catch (error) {
        resultDiv.innerHTML = `API error: ${error.message}`;
    }
}

async function fetchAdverts() {
    const start = performance.now();

    const response = await fetch(API_URL);

    const end = performance.now();

    const responseTime = end - start;

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return {
        response,
        data,
        responseTime
    };
}

function createTests(response, data, responseTime) {
    return [
        {
            name: "Status is 200",
            pass: response.status === 200
        },
        {
            name: "Response is array",
            pass: Array.isArray(data)
        },
        {
            name: "Array is not empty",
            pass: data.length > 0
        },
        {
            name: "Every advert has id",
            pass: data.every(item => typeof item.id === "number")
        },
        {
            name: "Every advert has title",
            pass: data.every(item => typeof item.title === "string")
        },
        {
            name: "Response time below 500ms",
            pass: responseTime < 500
        }
    ];
}

function renderSummary(summaryDiv, tests, responseTime) {
    const passed = tests.filter(test => test.pass).length;
    const failed = tests.length - passed;

    summaryDiv.innerHTML = `
        Total tests: ${tests.length}<br><br>
        Passed: ${passed}<br><br>
        Failed: ${failed}<br><br>
        Response time: ${responseTime.toFixed(2)} ms
    `;
}

function renderTests(resultDiv, tests) {
    resultDiv.innerHTML = tests.map(test => `
        <p class="${test.pass ? "pass" : "fail"}">
            ${test.pass ? "✔" : "❌"} ${test.name}
        </p>
    `).join("");
}