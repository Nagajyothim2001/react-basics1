// -----------------------------
// Example 1: Create Hello World
// -----------------------------
// React.createElement(tagName, props, children)
// Here we create <h1 id="heading">Hello World from React</h1>

const heading = React.createElement("h1", { id: "heading" }, "Hello World from React");
console.log(heading); // returns a React object (virtual DOM element)

// Rendering into the root element
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

// -----------------------------
// Example 2: Create nested divs
// -----------------------------
// Structure we want:
// <div id="parent">
//    <div id="child">
//       <h1>I’m h1 tag</h1>
//       <h2>I’m h2 tag</h2>
//    </div>
// </div>

// Single child
const parent1 = React.createElement("div", { id: "parent" },
  React.createElement("div", { id: "child" },
    React.createElement("h1", {}, "I'm h1 tag")
  )
);
console.log(parent1);

// Multiple children (use array [])
const parent2 = React.createElement("div", { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I'm h1 tag"),
    React.createElement("h2", {}, "I'm h2 tag")
  ])
);
console.log(parent2);

// -----------------------------
// Example 3: Multiple siblings
// -----------------------------
// Structure we want:
// <div id="parent">
//    <div id="child">
//       <h1>I’m h1 tag</h1>
//       <h2>I’m h2 tag</h2>
//    </div>
//    <div id="child2">
//       <h1>I’m h1 tag</h1>
//       <h2>I’m h2 tag</h2>
//    </div>
// </div>

const parent3 = React.createElement("div", { id: "parent" },
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I'm h1 tag"),
    React.createElement("h2", {}, "I'm h2 tag")
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I'm h1 tag"),
    React.createElement("h2", {}, "I'm h2 tag")
  ])
);
console.log(parent3);

const root2 = ReactDOM.createRoot(document.getElementById("root"));
root2.render(parent3);
