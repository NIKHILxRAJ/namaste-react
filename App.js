// App.js
const parent = React.createElement(
  "div",
  { id: "parent" },
  [React.createElement(
    "div",
    { id: "child1" },
   [ React.createElement("h1", {}, "I am just an h1 tag of child 1!!"),React.createElement("h2", {}, "I am just an h2 tag of child 1!!"),React.createElement("h3", {}, "I am just an h3 tag of child 1!!"),
    React.createElement(
    "div",
    { id: "child2" },
   [ React.createElement("h1", {}, "I am just an h1 tag of child 2!!"),React.createElement("h2", {}, "I am just an h2 tag of child 2!!"),React.createElement("h3", {}, "I am just an h3 tag of child 2!!")]
  )
   ]
  )]
);
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
