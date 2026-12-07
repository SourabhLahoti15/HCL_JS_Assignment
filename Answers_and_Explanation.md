# JavaScript Practical Challenge — Answers & Explanations

**Folder:** `Assignment/Function_Expression_Assignment`

---

## Step 1 — Function Declarations (`step1_function_declarations.js`)

- **Prediction:** All four functions (`add`, `subtract`, `multiply`, `divide`) will run without any error even though they are called before they are declared.
- **Observed Output:**
  ```text
  Addition: 30
  Subtraction: 10
  Multiplication: 200
  Division: 2
  ```
- **Explanation:**
  Before running the code, JavaScript goes through a memory creation phase called **hoisting**. **Function declarations are fully hoisted**—both their name and their full function body are stored in memory before execution starts. Because of this, you can call them before the line where they are written.

---

## Step 2 — Function Expressions (`step2_function_expressions.js`)

- **Prediction:** Calling `add` before `const add = function(...)` will fail with a `ReferenceError`. Moving all calls below the function expressions will work normally.
- **Observed Output:**
  - Before initialization: `ReferenceError: Cannot access 'add' before initialization`
  - After initialization:
    ```text
    Addition: 30
    Subtraction: 10
    Multiplication: 200
    Division: 2
    ```
- **Explanation:**
  A **function expression** is stored inside a variable (`const add = ...`). Only the variable declaration `add` is hoisted, not the function value itself. Because `const` is used, `add` stays in the **Temporal Dead Zone (TDZ)** until the `const add = ...` line runs. Accessing a variable in the TDZ throws a `ReferenceError`.

---

## Step 3 — Experiment with `var`, `let`, and `const` (`step3_var_let_const.js`)

- **Allowed vs Error Operations:**
  - `var result1`: Can be **redeclared** in the same scope and **reassigned** a new value.
  - `let result2`: **Cannot be redeclared** in the same scope (`SyntaxError: Identifier 'result2' has already been declared`), but **can be reassigned**.
  - `const result3`: **Cannot be redeclared** (`SyntaxError`) and **cannot be reassigned** (`TypeError: Assignment to constant variable.`).

- **Comparison Table:**

| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Redeclared in same scope?** | Yes | No (`SyntaxError`) | No (`SyntaxError`) |
| **Reassigned?** | Yes | Yes | No (`TypeError`) |
| **Accessed before initialization?** | Yes (returns `undefined`) | No (`ReferenceError`) | No (`ReferenceError`) |
| **Hoisted?** | Yes (initialized as `undefined`) | Yes (stays in TDZ, uninitialized) | Yes (stays in TDZ, uninitialized) |

---

## Step 4 — Variable Hoisting & TDZ (`step4_hoisting_tdz.js`)

- **Predictions & Observed Outputs:**
  1. **Experiment A (`var x`):** Predicted `undefined` → Observed: `undefined`
  2. **Experiment B (`let y`):** Predicted `ReferenceError` → Observed: `ReferenceError: Cannot access 'y' before initialization`
  3. **Experiment C (`const z`):** Predicted `ReferenceError` → Observed: `ReferenceError: Cannot access 'z' before initialization`

- **Role of TDZ and why `var` differs:**
  - The **Temporal Dead Zone (TDZ)** is the time from the start of a scope until a `let` or `const` variable's declaration line is reached. During the TDZ, the variable exists in memory, so JavaScript knows it is there, but it is **not initialized** yet—trying to use it throws a `ReferenceError`.
  - A `var` variable is hoisted and **automatically initialized with `undefined`**, so accessing it before its assignment simply prints `undefined` instead of throwing an error.

---

## Step 5 — Final Smart Calculator (`step5_smart_calculator.js`)

- **Observed Output:**
  ```text
  Calculator: Smart Calculator

  First Number: 20
  Second Number: 10

  Addition: 30
  Subtraction: 10
  Multiplication: 200
  Division: 2
  ```

---

## Step 6 — Concept Check (Written Answers)

1. **What is the difference between a Function Declaration and a Function Expression?**
   A **Function Declaration** starts directly with the `function` keyword and a name (e.g., `function add(a, b) {}`), and it is completely hoisted. A **Function Expression** assigns a function into a variable (e.g., `const add = function(a, b) {};`), so it follows variable hoisting rules instead.

2. **Why can a Function Declaration be called before its definition?**
   Because during JavaScript's memory setup (hoisting) phase, the entire function—both its name and its code—is loaded into memory before the code executes line by line.

3. **Are Function Expressions hoisted? Explain precisely.**
   The **function itself is not hoisted**. Only the **variable name** holding the function expression is hoisted:
   - With `let` or `const`, the variable stays uninitialized in the TDZ, causing a `ReferenceError` if called early.
   - With `var`, the variable is initialized as `undefined`, causing a `TypeError` (`... is not a function`) if called early.

4. **How does hoisting differ for `var`, `let`, and `const`?**
   All three are hoisted to the top of their scope, but `var` is initialized with `undefined` right away, whereas `let` and `const` remain uninitialized in the TDZ until execution reaches their declaration line.

5. **What is the Temporal Dead Zone?**
   The Temporal Dead Zone (TDZ) is the gap between entering a block/scope and the line where a `let` or `const` variable is declared and initialized. Reading or writing the variable inside this zone throws a `ReferenceError`.

6. **Why does accessing a `var` variable before initialization return `undefined`, while accessing a `let` or `const` variable throws an error?**
   Because JavaScript sets `var` to `undefined` during the creation phase, whereas `let` and `const` are left uninitialized in the TDZ specifically to catch bugs from using variables too early.

7. **What is the difference between `ReferenceError` and `TypeError`?**
   - **`ReferenceError`** happens when you try to use a variable that does not exist or cannot be accessed yet (for example, accessing a `let`/`const` variable inside the TDZ).
   - **`TypeError`** happens when a variable exists and is accessible, but you perform an invalid operation on its type or binding (for example, reassigning a `const` variable or calling `undefined` as a function).
