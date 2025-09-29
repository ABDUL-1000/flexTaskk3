// Application State
const appState = {
    currentSection: 'home',
    functionalComponent: {
        count: 0,
        message: 'Hello from Functional Component!'
    },
    classComponent: {
        count: 0,
        message: 'Hello from Class Component!'
    },
    counter: 0,
    users: [
        { id: 1, name: 'John Doe', age: 25, role: 'Developer' },
        { id: 2, name: 'Jane Smith', age: 30, role: 'Designer' },
        { id: 3, name: 'Mike Johnson', age: 28, role: 'Manager' }
    ]
};

// Virtual DOM Simulation
let previousVirtualDOM = null;
let currentVirtualDOM = null;

function createVirtualDOM() {
    return {
        timestamp: Date.now(),
        functionalCount: appState.functionalComponent.count,
        classCount: appState.classComponent.count,
        mainCounter: appState.counter
    };
}

function updateVirtualDOM() {
    previousVirtualDOM = currentVirtualDOM;
    currentVirtualDOM = createVirtualDOM();
    
    if (previousVirtualDOM) {
        highlightChanges();
    }
}

function highlightChanges() {
    // Remove previous highlights
    document.querySelectorAll('.node.changed').forEach(node => {
        node.classList.remove('changed');
    });
    
    // Highlight changes
    if (previousVirtualDOM.functionalCount !== currentVirtualDOM.functionalCount) {
        const node = document.querySelector('[data-node="functional-count"]');
        if (node) node.classList.add('changed');
    }
    
    if (previousVirtualDOM.classCount !== currentVirtualDOM.classCount) {
        const node = document.querySelector('[data-node="class-count"]');
        if (node) node.classList.add('changed');
    }
    
    if (previousVirtualDOM.mainCounter !== currentVirtualDOM.mainCounter) {
        const node = document.querySelector('[data-node="main-counter"]');
        if (node) node.classList.add('changed');
    }
}

// Navigation
function showSection(section) {
    appState.currentSection = section;
    render();
    updateVirtualDOM();
}

// Component Functions
function incrementFuncCount() {
    appState.functionalComponent.count++;
    renderFunctionalComponent();
    updateVirtualDOM();
}

function changeFuncMessage() {
    appState.functionalComponent.message = 'Message updated at ' + new Date().toLocaleTimeString();
    renderFunctionalComponent();
    updateVirtualDOM();
}

function incrementClassCount() {
    appState.classComponent.count++;
    renderClassComponent();
    updateVirtualDOM();
}

function changeClassMessage() {
    appState.classComponent.message = 'Message updated at ' + new Date().toLocaleTimeString();
    renderClassComponent();
    updateVirtualDOM();
}

function incrementCounter() {
    appState.counter++;
    renderCounter();
    updateVirtualDOM();
}

function decrementCounter() {
    appState.counter--;
    renderCounter();
    updateVirtualDOM();
}

function resetCounter() {
    appState.counter = 0;
    renderCounter();
    updateVirtualDOM();
}

// Rendering Functions
function renderFunctionalComponent() {
    const funcComp = document.getElementById('functional-component');
    if (funcComp) {
        funcComp.querySelector('#func-message').textContent = appState.functionalComponent.message;
        funcComp.querySelector('#func-count').textContent = appState.functionalComponent.count;
    }
}

function renderClassComponent() {
    const classComp = document.getElementById('class-component');
    if (classComp) {
        classComp.querySelector('#class-message').textContent = appState.classComponent.message;
        classComp.querySelector('#class-count').textContent = appState.classComponent.count;
    }
}

function renderCounter() {
    const counter = document.getElementById('counter-component');
    if (counter) {
        counter.querySelector('#counter-value').textContent = appState.counter;
    }
}

function renderUserCards() {
    const container = document.getElementById('users-container');
    if (container) {
        container.innerHTML = appState.users.map(user => `
            <div class="user-card">
                <h4>${user.name}</h4>
                <p>Age: ${user.age}</p>
                <p>Role: ${user.role}</p>
            </div>
        `).join('');
    }
}

// Main Render Function
function render() {
    const mainContent = document.getElementById('main-content');
    
    switch(appState.currentSection) {
        case 'home':
            mainContent.innerHTML = `
                <div class="home-section">
                    <h1>React Learning Outcomes</h1>
                    <p>Select a topic from the navigation to learn more about React concepts</p>
                    <div class="topics-grid">
                        <div class="topic-card" onclick="showSection('virtual-dom')">
                            <h3>Virtual DOM</h3>
                            <p>Understanding React's rendering mechanism</p>
                        </div>
                        <div class="topic-card" onclick="showSection('state-props')">
                            <h3>State & Props</h3>
                            <p>Data management in React components</p>
                        </div>
                        <div class="topic-card" onclick="showSection('jsx')">
                            <h3>JSX</h3>
                            <p>JavaScript XML syntax</p>
                        </div>
                        <div class="topic-card" onclick="showSection('components')">
                            <h3>Components</h3>
                            <p>Functional & Class components</p>
                        </div>
                        <div class="topic-card" onclick="showSection('events')">
                            <h3>Event Handlers</h3>
                            <p>Handling user interactions</p>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'virtual-dom':
            mainContent.innerHTML = `
                <div class="content-section">
                    <h2>Virtual DOM</h2>
                    <p>The Virtual DOM is a programming concept where a "virtual" representation of the UI is kept in memory.</p>
                    <div class="demo-box">
                        <h3>How it works:</h3>
                        <ol>
                            <li>When state changes, a new virtual DOM tree is created</li>
                            <li>The new tree is compared with the previous one (diffing)</li>
                            <li>Only the changed elements are updated in the real DOM</li>
                        </ol>
                        
                        <div class="virtual-dom-demo">
                            <div class="dom-tree">
                                <h4>Previous Virtual DOM</h4>
                                <div class="node" data-node="functional-count">Functional Count: ${previousVirtualDOM ? previousVirtualDOM.functionalCount : 'N/A'}</div>
                                <div class="node" data-node="class-count">Class Count: ${previousVirtualDOM ? previousVirtualDOM.classCount : 'N/A'}</div>
                                <div class="node" data-node="main-counter">Main Counter: ${previousVirtualDOM ? previousVirtualDOM.mainCounter : 'N/A'}</div>
                            </div>
                            <div class="dom-tree">
                                <h4>Current Virtual DOM</h4>
                                <div class="node" data-node="functional-count">Functional Count: ${appState.functionalComponent.count}</div>
                                <div class="node" data-node="class-count">Class Count: ${appState.classComponent.count}</div>
                                <div class="node" data-node="main-counter">Main Counter: ${appState.counter}</div>
                            </div>
                        </div>
                        
                        <div class="counter" id="counter-component">
                            <h3>Counter Component</h3>
                            <p>Current count: <strong id="counter-value">${appState.counter}</strong></p>
                            <div class="counter-buttons">
                                <button onclick="decrementCounter()">-</button>
                                <button onclick="resetCounter()">Reset</button>
                                <button onclick="incrementCounter()">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'state-props':
            mainContent.innerHTML = `
                <div class="content-section">
                    <h2>State vs Props</h2>
                    <div class="comparison">
                        <div class="state-section">
                            <h3>State (Mutable)</h3>
                            <div id="functional-component" class="functional-component">
                                <h4>Functional Component (Simulated)</h4>
                                <p id="func-message">${appState.functionalComponent.message}</p>
                                <p>Count: <span id="func-count">${appState.functionalComponent.count}</span></p>
                                <button onclick="incrementFuncCount()">Increment Count</button>
                                <button onclick="changeFuncMessage()">Change Message</button>
                            </div>
                        </div>
                        <div class="props-section">
                            <h3>Props (Immutable)</h3>
                            <div class="users-grid" id="users-container">
                                ${appState.users.map(user => `
                                    <div class="user-card">
                                        <h4>${user.name}</h4>
                                        <p>Age: ${user.age}</p>
                                        <p>Role: ${user.role}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'jsx':
            mainContent.innerHTML = `
                <div class="content-section">
                    <h2>JSX (JavaScript XML)</h2>
                    <p>JSX allows us to write HTML-like syntax in JavaScript</p>
                    <div class="code-example">
                        <h3>JSX Features:</h3>
                        <ul>
                            <li>Embed expressions with <span class="highlight">{}</span></li>
                            <li>Use <span class="highlight">className</span> instead of class</li>
                            <li>Self-close tags</li>
                            <li>JavaScript expressions work inside JSX</li>
                        </ul>
                        <div class="jsx-demo">
                            <p>Current time: <span class="highlight">${new Date().toLocaleTimeString()}</span></p>
                            <p>Math calculation: 5 + 3 = <span class="highlight">${5 + 3}</span></p>
                            <button class="jsx-button" onclick="alert('JSX event handled!')">
                                Click me (JSX Event)
                            </button>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'components':
            mainContent.innerHTML = `
                <div class="content-section">
                    <h2>Components</h2>
                    <div class="components-demo">
                        <div class="functional-comp">
                            <h3>Functional Component</h3>
                            <div id="functional-component" class="functional-component">
                                <h4>Functional Component (Simulated)</h4>
                                <p id="func-message">${appState.functionalComponent.message}</p>
                                <p>Count: <span id="func-count">${appState.functionalComponent.count}</span></p>
                                <button onclick="incrementFuncCount()">Increment Count</button>
                                <button onclick="changeFuncMessage()">Change Message</button>
                            </div>
                        </div>
                        <div class="class-comp">
                            <h3>Class Component</h3>
                            <div id="class-component" class="class-component">
                                <h4>Class Component (Simulated)</h4>
                                <p id="class-message">${appState.classComponent.message}</p>
                                <p>Count: <span id="class-count">${appState.classComponent.count}</span></p>
                                <button onclick="incrementClassCount()">Increment Count</button>
                                <button onclick="changeClassMessage()">Change Message</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'events':
            mainContent.innerHTML = `
                <div class="content-section">
                    <h2>Event Handlers</h2>
                    <div class="events-demo">
                        <div class="counter" id="counter-component">
                            <h3>Counter Component</h3>
                            <p>Current count: <strong id="counter-value">${appState.counter}</strong></p>
                            <div class="counter-buttons">
                                <button onclick="decrementCounter()">-</button>
                                <button onclick="resetCounter()">Reset</button>
                                <button onclick="incrementCounter()">+</button>
                            </div>
                        </div>
                        <div class="event-buttons">
                            <button onclick="alert('Button clicked!')">Click Event</button>
                            <input type="text" placeholder="Type something..." oninput="console.log('Input:', this.value)">
                            <button onmouseover="console.log('Mouse over!')" onmouseout="console.log('Mouse out!')">
                                Hover over me
                            </button>
                        </div>
                    </div>
                </div>
            `;
            break;
    }
    
    // Initialize virtual DOM on first render
    if (!currentVirtualDOM) {
        updateVirtualDOM();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    render();
    console.log('React Learning App initialized successfully!');
});