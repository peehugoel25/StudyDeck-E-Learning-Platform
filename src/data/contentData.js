/* ============================================================
   StudyDeck — content-data.js
   The full Learning catalog: subjects grouped by category, each
   with structured content across every tab on the subject page.
   Loaded on every page (right after main.js) so the floating
   study assistant and progress pages can both use it.
   ============================================================ */

export const LEARNING_SUBJECTS = [
  // ---- Programming Languages ----
  { code:'Python', name:'Python', icon:'fa-brands fa-python', cat:'Programming Languages', catClass:'cat-prog', desc:'Scripting, data handling and automation.' },
  { code:'C', name:'C Programming', icon:'fa-code', cat:'Programming Languages', catClass:'cat-prog', desc:'Pointers, memory management and low-level logic.' },
  { code:'Cpp', name:'C++', icon:'fa-code', cat:'Programming Languages', catClass:'cat-prog', desc:'OOP, the STL and competitive-programming essentials.' },
  { code:'Java', name:'Java', icon:'fa-mug-hot', cat:'Programming Languages', catClass:'cat-prog', desc:'Core OOP, collections and backend fundamentals.' },
  { code:'OOP', name:'OOP Concepts', icon:'fa-cubes', cat:'Programming Languages', catClass:'cat-prog', desc:'Object-oriented principles that apply across every language.' },
  { code:'DS', name:'Data Structures & Algorithms', icon:'fa-diagram-project', cat:'Programming Languages', catClass:'cat-prog', desc:'Core data structures and algorithmic problem solving.' },

  // ---- Web Development ----
  { code:'HTML', name:'HTML', icon:'fa-brands fa-html5', cat:'Web Development', catClass:'cat-web', desc:'Semantic structure for the web.' },
  { code:'CSS', name:'CSS', icon:'fa-brands fa-css3-alt', cat:'Web Development', catClass:'cat-web', desc:'Styling, layout and responsive design.' },
  { code:'JS', name:'JavaScript', icon:'fa-brands fa-js', cat:'Web Development', catClass:'cat-web', desc:'Interactivity, the DOM and modern ES6+.' },
  { code:'React', name:'React', icon:'fa-brands fa-react', cat:'Web Development', catClass:'cat-web', desc:'Component-based UI development.' },

  // ---- Databases ----
  { code:'MySQL', name:'MySQL', icon:'fa-database', cat:'Databases', catClass:'cat-db', desc:'The world\'s most popular relational database.' },
  { code:'MongoDB', name:'MongoDB', icon:'fa-leaf', cat:'Databases', catClass:'cat-db', desc:'Document-oriented NoSQL database.' },
  { code:'PostgreSQL', name:'PostgreSQL', icon:'fa-database', cat:'Databases', catClass:'cat-db', desc:'Advanced open-source relational database.' },
  { code:'DBMS', name:'DBMS Fundamentals', icon:'fa-table', cat:'Databases', catClass:'cat-db', desc:'ER modeling, normalization and transactions.' },

  // ---- Core Computer Science ----
  { code:'OS', name:'Operating Systems', icon:'fa-microchip', cat:'Core Computer Science', catClass:'cat-core', desc:'Processes, scheduling, memory and file systems.' },
  { code:'CN', name:'Computer Networks', icon:'fa-tower-broadcast', cat:'Core Computer Science', catClass:'cat-core', desc:'OSI model, routing and network protocols.' },

  // ---- AI & Data Science ----
  { code:'AIML', name:'AI & Machine Learning', icon:'fa-robot', cat:'AI & Data Science', catClass:'cat-ai', desc:'Core machine learning algorithms and concepts.' },
  { code:'DL', name:'Deep Learning', icon:'fa-brain', cat:'AI & Data Science', catClass:'cat-ai', desc:'Neural networks and modern architectures.' },

  // ---- Math & Foundations ----
  { code:'Math', name:'Mathematics & Foundations', icon:'fa-square-root-variable', cat:'Math & Foundations', catClass:'cat-math', desc:'Discrete math, calculus and CS foundations.' }
];

export const LEARNING_CATEGORIES = ['Programming Languages','Web Development','Databases','Core Computer Science','AI & Data Science','Math & Foundations'];

/* Each subject: lectureNotes (chapter-wise), videos, importantPoints,
   revision, assignments, questions, formulas, cheatsheet, flashcards, examPrep */
export const LEARNING_CONTENT = {

Python: {
  lectureNotes:[
    { ch:'Chapter 1 — Basics & Syntax', points:['Python is dynamically typed and interpreted — no compilation step needed.','Indentation defines blocks instead of braces; be consistent with spaces/tabs.','Core types: int, float, str, bool, list, tuple, dict, set, NoneType.'] },
    { ch:'Chapter 2 — Control Flow & Functions', points:['if/elif/else, for, while — for loops iterate directly over sequences.','Functions use def, support default/keyword args, *args and **kwargs.','List comprehensions: [x*x for x in range(10) if x%2==0].'] },
    { ch:'Chapter 3 — Data Structures & Files', points:['Lists are mutable; tuples are immutable; dicts are key-value hash maps.','Use "with open(file) as f:" so files close automatically.','Exceptions handled with try/except/else/finally.'] },
    { ch:'Chapter 4 — OOP & Modules', points:['Classes defined with class; __init__ is the constructor.','Modules imported with import/from...import; packages are folders with __init__.py.','pip installs third-party packages; venv isolates project dependencies.'] }
  ],
  videos:[ ['Python Basics in 15 Minutes','15:12','Syntax & Data Types'], ['Working with Lists & Dictionaries','13:40','Core Data Structures'], ['File Handling & Exceptions','10:05','Reading, Writing, try/except'] ],
  importantPoints:['Everything in Python is an object, including functions and classes.','Mutable default arguments (e.g. def f(x=[])) are a classic bug source — avoid them.','"is" compares identity, "==" compares value.','List slicing: lst[start:stop:step] never raises an IndexError.','Generators (yield) produce values lazily, saving memory on large sequences.'],
  revision:['Review comprehensions (list/dict/set) — they replace most manual loops.','Walk through mutable vs immutable types with a quick example.','Recall the four pillars of OOP as applied in Python classes.','Practice try/except/else/finally ordering.'],
  assignments:['Write a function that returns the frequency of each word in a string.','Build a simple contact book using a dictionary, with add/search/delete.','Implement a class Rectangle with area() and perimeter() methods.','Read a CSV file and print the row with the highest value in a chosen column.'],
  questions:['What is the difference between a list and a tuple?','Explain Python\'s GIL (Global Interpreter Lock) in one or two sentences.','What does *args and **kwargs let you do?','How does Python manage memory (reference counting + garbage collector)?'],
  formulas:['List comprehension: [expr for item in iterable if cond]','Lambda: lambda x, y: x + y','f-string: f"{name} is {age} years old"','Unpacking: a, *rest = [1,2,3,4]'],
  cheatsheet:['len(x), type(x), range(start,stop,step)','sorted(x, key=..., reverse=True)','dict.get(key, default), dict.items()','try: ... except Exception as e: ...','"".join(list), str.split(","), str.strip()'],
  flashcards:[
    {q:'What is a Python decorator?', a:'A function that wraps another function to extend its behavior, applied with @decorator syntax.'},
    {q:'What is the difference between "==" and "is"?', a:'"==" checks value equality; "is" checks whether two references point to the same object in memory.'},
    {q:'What is a generator?', a:'A function using "yield" that produces values one at a time, pausing state between calls — memory efficient for large sequences.'},
    {q:'What does PEP 8 refer to?', a:'The official Python style guide covering naming conventions, indentation and formatting.'},
    {q:'What is list slicing?', a:'Extracting a sub-list using lst[start:stop:step], e.g. lst[1:4] or lst[::-1] to reverse.'},
    {q:'Name two ways to merge two dictionaries.', a:'dict1.update(dict2), or the merge operator {**dict1, **dict2} (Python 3.5+).'}
  ],
  examPrep:['High-weightage: OOP (classes, inheritance), exception handling, file I/O.','Practice tracing list/dict comprehensions by hand — a common exam question.','Be ready to explain mutable vs immutable with code examples.','Revisit *args/**kwargs — frequently asked in vivas and interviews.']
},

C: {
  lectureNotes:[
    { ch:'Chapter 1 — Basics', points:['C programs compile to machine code via a compiler (gcc) — faster but less safe than interpreted languages.','Core types: int, float, char, double; sizes are platform-dependent.','printf/scanf for formatted I/O using format specifiers (%d, %s, %f).'] },
    { ch:'Chapter 2 — Pointers & Arrays', points:['A pointer stores a memory address; "*" dereferences, "&" takes an address.','Arrays decay to pointers to their first element when passed to functions.','Pointer arithmetic moves by the size of the pointed-to type, not by 1 byte.'] },
    { ch:'Chapter 3 — Memory & Structures', points:['malloc/calloc allocate heap memory; free() releases it — mismatched calls cause leaks.','struct groups related variables; typedef can give it a shorter alias.','A dangling pointer points to freed memory — set pointers to NULL after free.'] },
    { ch:'Chapter 4 — Functions & Files', points:['Functions pass arguments by value by default — use pointers to modify the caller\'s data.','Recursion needs a base case or it overflows the call stack.','File I/O via fopen/fread/fwrite/fclose using FILE* handles.'] }
  ],
  videos:[ ['Pointers Explained Simply','16:48','Memory Addresses'], ['Dynamic Memory Allocation','14:22','malloc, calloc, free'], ['Structures & Unions','12:10','Custom Data Types'] ],
  importantPoints:['Uninitialized pointers ("wild pointers") are a common source of crashes.','Arrays in C have no built-in bounds checking — overflow is the programmer\'s responsibility.','"const" before a pointer type protects the pointed-to value from modification.','sizeof() is evaluated at compile time for fixed types.','Global variables default to zero-initialized; local variables do not.'],
  revision:['Redraw the pointer-to-pointer diagram (int **pp) until it\'s automatic.','Trace through a manual linked-list insert/delete by hand.','Recall malloc vs calloc vs realloc differences.','Review structure padding and why sizeof(struct) isn\'t always the sum of fields.'],
  assignments:['Write a program that reverses a string in place using pointers.','Implement a singly linked list with insert, delete and print operations.','Write a function using recursion to compute factorial and Fibonacci.','Simulate a simple student record system using an array of structs.'],
  questions:['What is the difference between malloc and calloc?','Explain pointer arithmetic with an example.','What is a dangling pointer and how do you avoid one?','Why does an array name "decay" into a pointer when passed to a function?'],
  formulas:['Pointer declaration: int *p = &x;','Dynamic array: int *arr = malloc(n * sizeof(int));','Struct: struct Point { int x, y; };','Function pointer: int (*fp)(int, int) = add;'],
  cheatsheet:['#include <stdio.h> / <stdlib.h> / <string.h>','printf("%d %s %f", a, s, f);','for(int i=0;i<n;i++){ }','malloc(n), free(ptr), sizeof(type)'],
  flashcards:[
    {q:'What does "&" mean before a variable?', a:'It returns the memory address of that variable (the address-of operator).'},
    {q:'What does "*" mean before a pointer variable?', a:'It dereferences the pointer, accessing the value stored at that address.'},
    {q:'Difference between malloc and calloc?', a:'malloc allocates uninitialized memory; calloc allocates and zero-initializes it, and takes (count, size) as two arguments.'},
    {q:'What is a NULL pointer?', a:'A pointer explicitly set to point to nothing (address 0) — dereferencing it crashes the program.'},
    {q:'What is the difference between ++i and i++?', a:'++i (pre-increment) increments then returns the value; i++ (post-increment) returns the value then increments.'},
    {q:'What causes a segmentation fault?', a:'Accessing memory the program doesn\'t own — e.g. dereferencing a NULL/dangling pointer or writing past array bounds.'}
  ],
  examPrep:['High-weightage: pointers, dynamic memory, linked lists.','Be ready to hand-trace pointer arithmetic on paper.','Practice writing malloc/free pairs correctly — memory leaks are commonly tested.','Review structures and how they\'re passed to functions (by value vs pointer).']
},

Cpp: {
  lectureNotes:[
    { ch:'Chapter 1 — From C to C++', points:['C++ adds classes, references and stronger type checking on top of C.','cin/cout replace scanf/printf, using the iostream library.','References (&) are aliases to existing variables — unlike pointers, they can\'t be null or reassigned.'] },
    { ch:'Chapter 2 — OOP in C++', points:['Classes support access specifiers: public, private, protected.','Constructors/destructors manage object lifetime automatically (RAII).','Inheritance and virtual functions enable runtime polymorphism.'] },
    { ch:'Chapter 3 — The STL', points:['vector, map, set, pair and algorithm are the backbone of competitive programming.','Iterators generalize array-style traversal across all STL containers.','Templates let you write generic, type-independent functions and classes.'] },
    { ch:'Chapter 4 — Memory & Modern C++', points:['new/delete manage heap memory manually; smart pointers (unique_ptr, shared_ptr) automate it.','Lambda expressions: [capture](params){ body }; common with STL algorithms.','auto lets the compiler infer a variable\'s type.'] }
  ],
  videos:[ ['C++ for Beginners','18:30','Syntax & I/O'], ['STL Crash Course','22:05','vector, map, set, algorithm'], ['OOP & Virtual Functions','17:12','Polymorphism in C++'] ],
  importantPoints:['A virtual destructor is required in a base class if you delete derived objects through a base pointer.','"this" pointer refers to the calling object inside a member function.','Operator overloading lets custom types use +, ==, << etc.','Multiple inheritance is supported, but can introduce the "diamond problem".','Prefer smart pointers over raw new/delete to avoid memory leaks.'],
  revision:['Review constructor types: default, parameterized, copy, and the "Rule of Three/Five".','Recall how virtual functions enable runtime polymorphism via the vtable.','Practice common STL patterns: sort(), lower_bound(), map iteration.','Compare pass-by-value, pass-by-reference and pass-by-pointer.'],
  assignments:['Implement a class Stack using a vector, with push/pop/peek.','Overload the + operator to add two Complex number objects.','Write a templated function max(T a, T b) that works for any comparable type.','Use STL map to count word frequency in a paragraph.'],
  questions:['What is the difference between function overloading and overriding?','Explain virtual functions and why they matter for polymorphism.','What is RAII and why is it important in C++?','Difference between a pointer and a reference?'],
  formulas:['Class: class Box { public: int w,h; int area(){ return w*h; } };','Virtual: virtual void speak() = 0; // pure virtual','Smart pointer: std::unique_ptr<int> p = std::make_unique<int>(5);','Template: template<typename T> T maxVal(T a, T b){ return a>b?a:b; }'],
  cheatsheet:['#include <vector> / <map> / <algorithm>','vector<int> v = {1,2,3}; v.push_back(4);','sort(v.begin(), v.end());','for(auto &x : v){ }','map<string,int> m; m["key"]=1;'],
  flashcards:[
    {q:'What is operator overloading?', a:'Redefining how an operator (like + or ==) behaves for a user-defined class or struct.'},
    {q:'What is a pure virtual function?', a:'A virtual function with "= 0" that has no implementation in the base class, forcing derived classes to override it (makes the class abstract).'},
    {q:'What does the STL stand for?', a:'The Standard Template Library — containers, iterators and algorithms like vector, map and sort().'},
    {q:'What is the Rule of Three?', a:'If a class defines a destructor, copy constructor, or copy assignment operator, it should usually define all three.'},
    {q:'Difference between stack and heap memory?', a:'Stack memory is automatically managed and fast (local variables); heap memory is manually managed (new/delete) and more flexible but slower.'},
    {q:'What is a lambda expression?', a:'An anonymous inline function, written as [capture](params){ body }, often passed to STL algorithms.'}
  ],
  examPrep:['High-weightage: OOP (inheritance, polymorphism), STL usage, pointers vs references.','Be ready to trace constructor/destructor call order in inheritance.','Practice writing a small class with overloaded operators.','Review common STL functions: sort, find, lower_bound, accumulate.']
},

Java: {
  lectureNotes:[
    { ch:'Chapter 1 — Language Basics', points:['Java is compiled to bytecode and run on the JVM — "write once, run anywhere".','Primitive types (int, double, boolean, char) vs reference types (objects, arrays).','public static void main(String[] args) is the program entry point.'] },
    { ch:'Chapter 2 — OOP in Java', points:['Every class implicitly extends Object; Java supports single inheritance of classes.','Interfaces define a contract; a class can implement multiple interfaces.','Access modifiers: public, private, protected, default (package-private).'] },
    { ch:'Chapter 3 — Collections & Generics', points:['List, Set, Map are the core collection interfaces; ArrayList, HashSet, HashMap are common implementations.','Generics (List<T>) provide compile-time type safety without casting.','Autoboxing converts between primitives and their wrapper classes automatically.'] },
    { ch:'Chapter 4 — Exceptions & Streams', points:['Checked exceptions must be declared or caught; unchecked (RuntimeException) need not be.','try-with-resources auto-closes resources implementing AutoCloseable.','Java Streams (list.stream().filter().map().collect()) enable functional-style processing.'] }
  ],
  videos:[ ['OOP Concepts Explained','14:32','Inheritance & Polymorphism'], ['Collections Framework Deep Dive','21:10','Lists, Sets & Maps'], ['Exception Handling in Java','11:47','Try/Catch/Finally'] ],
  importantPoints:['Java has no pointers — references are managed and garbage collected automatically.','String is immutable; StringBuilder is used for efficient string concatenation.','"==" compares object references; .equals() compares content.','Interfaces can have default and static methods since Java 8.','The JVM\'s garbage collector reclaims memory for objects with no reachable references.'],
  revision:['Review the four OOP pillars with a Java example for each.','Recall checked vs unchecked exceptions and when to use custom exceptions.','Practice common collection operations: sort, iterate, filter with streams.','Review method overloading vs overriding differences.'],
  assignments:['Create an Animal base class with Dog and Cat subclasses overriding a sound() method.','Build a simple bank account class with deposit/withdraw and custom exceptions for insufficient funds.','Use a HashMap to count character frequency in a string.','Write a program using Streams to filter and sort a list of objects by a property.'],
  questions:['What is the difference between an interface and an abstract class?','Explain the purpose of the "final" keyword in three different contexts.','What is the difference between == and .equals() for objects?','How does Java achieve platform independence?'],
  formulas:['Class: class Dog extends Animal { void sound(){ System.out.println("Bark"); } }','Interface: interface Shape { double area(); }','Generic: List<String> names = new ArrayList<>();','Stream: list.stream().filter(x -> x > 5).collect(Collectors.toList());'],
  cheatsheet:['System.out.println(x);','ArrayList<Integer> list = new ArrayList<>();','HashMap<String,Integer> map = new HashMap<>();','try { } catch(Exception e) { } finally { }','for(String s : list){ }'],
  flashcards:[
    {q:'What is inheritance in Java?', a:'An OOP mechanism where a subclass acquires the fields and methods of a superclass using "extends", enabling code reuse.'},
    {q:'What is polymorphism?', a:'The ability of one method/interface to behave differently depending on the object — achieved via overriding (runtime) and overloading (compile-time).'},
    {q:'What is encapsulation?', a:'Bundling data and methods together while restricting direct access to internal state, usually via private fields and public getters/setters.'},
    {q:'What is the JVM?', a:'The Java Virtual Machine — it executes compiled bytecode, making Java programs portable across platforms.'},
    {q:'Difference between ArrayList and LinkedList?', a:'ArrayList offers fast random access (array-backed); LinkedList offers fast insertion/deletion (node-backed) but slower access.'},
    {q:'What is a constructor?', a:'A special method, matching the class name, that initializes a new object when it is created with "new".'}
  ],
  examPrep:['High-weightage: OOP pillars, exception handling, collections.','Be ready to compare interface vs abstract class with examples.','Practice writing a small inheritance hierarchy with method overriding.','Review common collection methods and their time complexities.']
},

OOP: {
  lectureNotes:[
    { ch:'Chapter 1 — The Four Pillars', points:['Encapsulation: bundling data + behavior, hiding internal state behind an interface.','Abstraction: exposing only essential features, hiding implementation complexity.','Inheritance: a class acquiring properties/behavior from a parent class.','Polymorphism: one interface, many implementations (overloading & overriding).'] },
    { ch:'Chapter 2 — Design Concepts', points:['Composition ("has-a") is often preferred over inheritance ("is-a") for flexibility.','Coupling should be low (classes depend minimally on each other); cohesion should be high.','SOLID principles guide maintainable OOP design (Single responsibility, Open/closed, etc.).'] },
    { ch:'Chapter 3 — Across Languages', points:['Python: everything is an object; uses duck typing rather than strict interfaces.','Java/C++: statically typed OOP with explicit interfaces/abstract classes.','All mainstream OOP languages implement the same four pillars with different syntax.'] }
  ],
  videos:[ ['The Four Pillars of OOP','16:20','Encapsulation, Abstraction, Inheritance, Polymorphism'], ['Composition vs Inheritance','12:40','Design Trade-offs'], ['SOLID Principles Intro','19:05','Writing Maintainable Classes'] ],
  importantPoints:['An abstract class can have both implemented and unimplemented methods; an interface (traditionally) has none.','"Favor composition over inheritance" avoids deep, fragile class hierarchies.','Polymorphism lets code depend on an abstraction rather than a concrete type.','Encapsulation reduces the risk of unintended state changes from outside a class.','Method overriding requires the same signature; overloading requires a different one.'],
  revision:['Write one real-world analogy for each of the four pillars.','Compare "is-a" (inheritance) vs "has-a" (composition) with examples.','Review the Single Responsibility and Open/Closed principles.'],
  assignments:['Design a Vehicle hierarchy (Car, Bike, Truck) demonstrating all four pillars.','Refactor a class with too many responsibilities into smaller, cohesive classes.','Implement the same small system twice — once with inheritance, once with composition — and compare.'],
  questions:['Why is encapsulation important for large codebases?','Give an example where composition is a better choice than inheritance.','What problem does polymorphism solve in real systems?'],
  formulas:['"is-a" relationship → inheritance (Dog is an Animal)','"has-a" relationship → composition (Car has an Engine)','Interface contract → class C implements I { ... }'],
  cheatsheet:['Encapsulation → private fields + public getters/setters','Abstraction → abstract class / interface','Inheritance → extends / : public (C++) / (Base) in Python','Polymorphism → override + overload'],
  flashcards:[
    {q:'What are the four pillars of OOP?', a:'Encapsulation, Abstraction, Inheritance and Polymorphism.'},
    {q:'What is the difference between abstraction and encapsulation?', a:'Abstraction hides complexity by exposing only essentials; encapsulation hides internal state by restricting direct access.'},
    {q:'What is method overriding?', a:'A subclass providing a new implementation for a method already defined in its superclass, with the same signature.'},
    {q:'What is method overloading?', a:'Defining multiple methods with the same name but different parameter lists within the same class.'},
    {q:'What does "favor composition over inheritance" mean?', a:'Prefer building objects from smaller parts (has-a) rather than deep class hierarchies (is-a), for more flexible, less fragile designs.'}
  ],
  examPrep:['High-weightage: definitions + a real-world example for each pillar.','Be ready to compare overloading vs overriding with code snippets.','Practice diagramming a small class hierarchy.']
},

DS: {
  lectureNotes:[
    { ch:'Chapter 1 — Linear Structures', points:['Arrays: contiguous memory, O(1) access, O(n) insert/delete in the middle.','Linked Lists: O(1) insert/delete at head, O(n) access; singly vs doubly linked.','Stacks (LIFO) and Queues (FIFO) — used in recursion, scheduling and BFS.'] },
    { ch:'Chapter 2 — Trees & Graphs', points:['Binary trees, BSTs (left < root < right), and balanced trees (AVL, Red-Black).','Tree traversals: in-order, pre-order, post-order, level-order (BFS).','Graphs: adjacency list vs matrix; traversed with BFS or DFS.'] },
    { ch:'Chapter 3 — Hashing & Heaps', points:['Hash tables give average O(1) lookup via a hash function + collision handling.','Heaps (min/max) give O(log n) insert and O(1) peek of the extreme element.','Priority queues are commonly implemented with a heap.'] },
    { ch:'Chapter 4 — Algorithms', points:['Sorting: merge sort & quicksort average O(n log n); bubble/insertion are O(n²).','Searching: binary search is O(log n) on sorted data.','Dynamic programming solves problems with overlapping subproblems via memoization/tabulation.'] }
  ],
  videos:[ ['Binary Trees from Scratch','18:02','Tree Traversals'], ['Graph Algorithms 101','25:15','BFS & DFS'], ['Sorting Algorithms Compared','16:40','Merge, Quick, Heap Sort'] ],
  importantPoints:['Big-O describes worst-case growth rate, not exact runtime.','A balanced BST keeps operations at O(log n); an unbalanced one can degrade to O(n).','BFS finds the shortest path in an unweighted graph; DFS is better for exploring/backtracking.','Dynamic programming = recursion + memoization to avoid recomputation.','Space complexity matters as much as time complexity in constrained environments.'],
  revision:['Redraw BFS and DFS traversal order on a sample graph by hand.','Compare time complexities of all major sorting algorithms.','Practice writing recursive tree traversals without looking at notes.','Review when to use a hash map vs a tree-based structure.'],
  assignments:['Implement a binary search tree with insert, search and in-order traversal.','Write BFS and DFS for a graph represented as an adjacency list.','Implement merge sort and measure its performance on a large array.','Solve the classic "two sum" problem using a hash map in O(n).'],
  questions:['Compare arrays and linked lists in terms of time complexity.','What is the time complexity of binary search and why does it need sorted data?','Explain the difference between BFS and DFS with a use case for each.','What is a hash collision, and how is it typically resolved?'],
  formulas:['Binary search: O(log n)','Balanced BST operations: O(log n)','Hash table average lookup: O(1)','Dynamic programming: time ≈ (number of states) × (work per state)'],
  cheatsheet:['Stack: push/pop (LIFO) — array or linked list backed','Queue: enqueue/dequeue (FIFO)','BFS → queue, DFS → stack/recursion','Heap: parent at i, children at 2i+1, 2i+2'],
  flashcards:[
    {q:'What is Big-O notation?', a:'A way to describe how an algorithm\'s runtime or space grows as input size increases, focusing on the worst case.'},
    {q:'What is the time complexity of binary search?', a:'O(log n), because each step halves the remaining search space.'},
    {q:'Difference between BFS and DFS?', a:'BFS explores level by level using a queue (good for shortest paths); DFS explores as deep as possible first using a stack or recursion.'},
    {q:'What is dynamic programming?', a:'An optimization technique that solves complex problems by breaking them into overlapping subproblems and caching results.'},
    {q:'What is a hash collision?', a:'When two different keys map to the same hash table slot; resolved via chaining (linked lists) or open addressing.'},
    {q:'When would you choose a linked list over an array?', a:'When frequent insertions/deletions are needed and random access isn\'t critical, since linked lists avoid shifting elements.'}
  ],
  examPrep:['High-weightage: tree traversals, sorting complexity, BFS/DFS.','Practice tracing algorithms step-by-step on paper — common in written exams.','Be ready to write pseudocode for common algorithms from memory.','Review time/space complexity trade-offs for each core data structure.']
},

HTML: {
  lectureNotes:[
    { ch:'Chapter 1 — Document Structure', points:['Every page starts with <!DOCTYPE html> and a root <html> containing <head> and <body>.','<head> holds metadata, <title>, and links to CSS/JS — it isn\'t rendered directly.','Semantic tags (<header>, <nav>, <main>, <section>, <footer>) improve accessibility and SEO.'] },
    { ch:'Chapter 2 — Content & Forms', points:['Headings <h1>-<h6> establish document outline; use only one <h1> per page.','Forms use <form>, <input>, <select>, <textarea>, with "name" attributes to submit data.','Tables (<table>, <tr>, <td>) are for tabular data, not layout.'] },
    { ch:'Chapter 3 — Media & Accessibility', points:['<img alt="...">, <video>, <audio> embed media; "alt" text is essential for screen readers.','ARIA attributes (aria-label, role) improve accessibility where semantics fall short.','Links use <a href="...">; relative vs absolute URLs matter for navigation.'] }
  ],
  videos:[ ['HTML5 Crash Course','14:55','Structure & Semantic Tags'], ['Building Accessible Forms','12:30','Inputs, Labels, Validation'], ['Semantic HTML Explained','9:40','Why Tags Matter'] ],
  importantPoints:['Semantic tags help search engines and assistive technology understand page structure.','Every <img> should have meaningful "alt" text (or alt="" if purely decorative).','Block elements (div, p) start on a new line; inline elements (span, a) don\'t.','Forms should always pair <label> with inputs via "for"/"id" for accessibility.','HTML5 introduced input types like email, date, number for built-in validation.'],
  revision:['List 8 semantic tags and when to use each.','Review the difference between block and inline elements.','Recall required attributes for an accessible image and form field.'],
  assignments:['Build a semantic blog page layout using header, nav, main, article, footer.','Create a registration form with proper labels and HTML5 validation attributes.','Mark up a simple data table with thead/tbody and appropriate headers.'],
  questions:['What is the difference between <div> and semantic tags like <section>?','Why is the "alt" attribute important on images?','What is the difference between relative and absolute file paths?'],
  formulas:['Link: <a href="page.html">Text</a>','Image: <img src="pic.jpg" alt="description">','Form input: <input type="email" name="email" required>'],
  cheatsheet:['<!DOCTYPE html>','<meta charset="UTF-8">','<meta name="viewport" content="width=device-width, initial-scale=1">','<header> <nav> <main> <section> <footer>'],
  flashcards:[
    {q:'What does semantic HTML mean?', a:'Using tags that describe their meaning/content (like <nav>, <article>) rather than generic <div>s, improving accessibility and SEO.'},
    {q:'What is the purpose of the "alt" attribute?', a:'It provides alternative text for images, read by screen readers and shown if the image fails to load.'},
    {q:'Difference between <div> and <span>?', a:'<div> is a block-level generic container; <span> is an inline generic container.'},
    {q:'What does the viewport meta tag do?', a:'It controls how a page is scaled and displayed on mobile devices, essential for responsive design.'}
  ],
  examPrep:['High-weightage: semantic tags, forms, accessibility basics.','Be ready to mark up a given design using the correct semantic structure.','Review common HTML5 input types and their built-in validation.']
},

CSS: {
  lectureNotes:[
    { ch:'Chapter 1 — Selectors & Box Model', points:['Selectors: element, .class, #id, [attribute], and combinators (>, +, space).','The box model: content → padding → border → margin, from inside out.','box-sizing: border-box makes width/height include padding and border.'] },
    { ch:'Chapter 2 — Layout', points:['Flexbox (display:flex) arranges items in a single row/column with alignment control.','Grid (display:grid) arranges items in two dimensions via rows and columns.','Positioning: static, relative, absolute, fixed, sticky each behave differently.'] },
    { ch:'Chapter 3 — Responsive & Modern CSS', points:['Media queries (@media) apply styles conditionally based on viewport size.','CSS variables (--name: value;) centralize design tokens, read with var(--name).','Specificity order: inline > ID > class/attribute/pseudo-class > element.'] }
  ],
  videos:[ ['Flexbox & Grid Crash Course','22:18','Modern CSS Layout'], ['The CSS Box Model','9:50','Padding, Border, Margin'], ['Responsive Design Principles','13:26','Mobile-First Approach'] ],
  importantPoints:['Mobile-first design starts with small-screen styles, then adds complexity via min-width media queries.','Flexbox is best for 1D layouts; Grid is best for 2D layouts.','CSS specificity, not just source order, determines which rule wins on conflict.','"em" is relative to the parent font size; "rem" is relative to the root font size.','Transitions/animations should avoid animating layout properties (width/height) for performance — prefer transform/opacity.'],
  revision:['Recall the box model order and what box-sizing changes.','Compare flex-direction, justify-content and align-items behavior.','Review CSS specificity calculation with a worked example.'],
  assignments:['Build a responsive navbar that collapses into a hamburger menu below 768px.','Create a 3-column responsive card layout using CSS Grid.','Center a div both horizontally and vertically using three different techniques.'],
  questions:['What is the CSS box model?','Explain the difference between Flexbox and Grid.','What is CSS specificity and how is it calculated?'],
  formulas:['Flex container: display:flex; justify-content:center; align-items:center;','Grid: display:grid; grid-template-columns:repeat(3,1fr); gap:16px;','Media query: @media (max-width:768px){ ... }'],
  cheatsheet:['box-sizing:border-box;','display:flex / grid / none','position:relative/absolute/fixed/sticky',':hover, :focus, ::before, ::after'],
  flashcards:[
    {q:'What is the CSS box model?', a:'The layout model where every element is a box made of content, padding, border and margin, from inside out.'},
    {q:'Flexbox vs Grid — when to use which?', a:'Flexbox for one-dimensional layouts (a row or column); Grid for two-dimensional layouts (rows and columns together).'},
    {q:'What does "position:sticky" do?', a:'The element behaves as relative until it crosses a scroll threshold, then sticks like position:fixed within its container.'},
    {q:'What is CSS specificity?', a:'The algorithm browsers use to decide which rule applies when multiple selectors match: inline styles > IDs > classes/attributes > elements.'}
  ],
  examPrep:['High-weightage: box model, Flexbox/Grid, specificity.','Practice building layouts from a given design mockup.','Review mobile-first responsive design with media query breakpoints.']
},

JS: {
  lectureNotes:[
    { ch:'Chapter 1 — Fundamentals', points:['let/const are block-scoped; var is function-scoped (avoid var in modern code).','Data types: string, number, boolean, object, array, null, undefined, symbol.','Functions are first-class — can be stored in variables, passed as arguments.'] },
    { ch:'Chapter 2 — The DOM & Events', points:['document.querySelector/querySelectorAll select elements; .addEventListener attaches behavior.','Event bubbling: events propagate from the target element up through its ancestors.','DOM manipulation: .textContent, .innerHTML, .classList, .setAttribute.'] },
    { ch:'Chapter 3 — Async JavaScript', points:['Callbacks → Promises → async/await, each solving the same problem more cleanly.','fetch() returns a Promise for making HTTP requests.','The event loop lets JS handle async operations despite being single-threaded.'] },
    { ch:'Chapter 4 — ES6+ Features', points:['Arrow functions (x => x*2) don\'t rebind "this".','Destructuring: const {name, age} = user; const [a,b] = arr;','Template literals: `Hello ${name}`; spread/rest operators (...).'] }
  ],
  videos:[ ['JavaScript DOM Manipulation','19:52','Events & Elements'], ['Async JS: Promises & Async/Await','17:30','Handling Async Operations'], ['ES6 Features You Should Know','14:15','Arrow Functions, Destructuring, Spread'] ],
  importantPoints:['"this" behaves differently in regular functions vs arrow functions.','Closures let an inner function "remember" variables from its outer scope.','JavaScript is single-threaded but non-blocking thanks to the event loop and callback/microtask queues.','Strict equality (===) avoids type coercion bugs that "==" can introduce.','Event delegation (listening on a parent) is more efficient than binding listeners to many children.'],
  revision:['Review closures with a small counter-function example.','Trace through a Promise chain vs the equivalent async/await code.','Recall event bubbling vs capturing, and when to use event.stopPropagation().','Practice common array methods: map, filter, reduce.'],
  assignments:['Build a to-do list with add/remove/complete using DOM manipulation.','Fetch data from a public API and render it as cards using fetch() + async/await.','Implement a debounce function from scratch and explain its use case.','Write a function using reduce() to calculate the total of an array of objects.'],
  questions:['What is a closure in JavaScript?','Explain the difference between == and ===.','What is event delegation and why is it useful?','Describe the difference between Promises and async/await.'],
  formulas:['Arrow function: const add = (a, b) => a + b;','Destructuring: const { name, age } = user;','Fetch: fetch(url).then(res => res.json()).then(data => ...);','Async/await: async function load(){ const data = await fetch(url); }'],
  cheatsheet:['document.querySelector(".class")','el.addEventListener("click", fn)','array.map(), .filter(), .reduce()','JSON.stringify(obj), JSON.parse(str)'],
  flashcards:[
    {q:'What is a closure?', a:'A function that retains access to variables from its enclosing scope even after that outer function has returned.'},
    {q:'Difference between let, const and var?', a:'var is function-scoped and hoisted; let and const are block-scoped; const cannot be reassigned after declaration.'},
    {q:'What is the event loop?', a:'The mechanism that lets single-threaded JavaScript handle asynchronous callbacks by queuing them and running them when the call stack is empty.'},
    {q:'What does "this" refer to in an arrow function?', a:'Arrow functions don\'t have their own "this" — they inherit it lexically from the enclosing scope.'},
    {q:'What is the DOM?', a:'The Document Object Model — a tree representation of an HTML page that JavaScript can read and manipulate.'},
    {q:'What does async/await do?', a:'It lets you write asynchronous, Promise-based code that looks synchronous, improving readability over chained .then() calls.'}
  ],
  examPrep:['High-weightage: closures, async/await, DOM events.','Practice tracing output of code involving var/let scoping.','Be ready to write a small event-driven DOM script from scratch.','Review array methods (map/filter/reduce) — frequently tested.']
},

React: {
  lectureNotes:[
    { ch:'Chapter 1 — Components & JSX', points:['React apps are built from components — functions that return JSX (HTML-like syntax in JS).','Props pass data from parent to child components, read-only.','A component re-renders whenever its state or props change.'] },
    { ch:'Chapter 2 — State & Hooks', points:['useState(initial) returns [value, setter] for component-local state.','useEffect(fn, deps) runs side effects after render, re-running when dependencies change.','Hooks must be called at the top level, never inside loops/conditions.'] },
    { ch:'Chapter 3 — Data Flow & Lists', points:['Data flows one-way (top-down); child-to-parent communication uses callback props.','Lists render via .map(), and each item needs a stable, unique "key" prop.','Lifting state up means moving shared state to the closest common ancestor.'] }
  ],
  videos:[ ['React Fundamentals','20:10','Components, Props, State'], ['useState & useEffect Explained','16:45','React Hooks'], ['Building a Todo App in React','24:30','Practical Walkthrough'] ],
  importantPoints:['The Virtual DOM lets React efficiently diff and update only what changed in the real DOM.','Never mutate state directly — always use the setter function (setX(...)).','Keys in lists help React identify which items changed, were added, or removed.','Controlled components keep form input values in React state, not the raw DOM.','Custom hooks let you extract and reuse stateful logic between components.'],
  revision:['Walk through the component lifecycle (mount, update, unmount) and matching hooks.','Review when useEffect\'s dependency array should be empty vs populated.','Practice "lifting state up" with a small two-component example.'],
  assignments:['Build a counter component with increment/decrement/reset buttons.','Create a controlled form that validates input and shows error messages.','Fetch and display a list of items from an API using useEffect + useState.'],
  questions:['What is the Virtual DOM and why does it improve performance?','What is the difference between props and state?','Why does React need a "key" prop when rendering lists?'],
  formulas:['Component: function Greeting({name}){ return <h1>Hi {name}</h1>; }','State: const [count, setCount] = useState(0);','Effect: useEffect(() => { ... }, [dependency]);'],
  cheatsheet:['const [state, setState] = useState(initial);','useEffect(() => {...}, [deps]);','list.map(item => <li key={item.id}>{item.name}</li>)','<Component prop={value} />'],
  flashcards:[
    {q:'What is JSX?', a:'A syntax extension that lets you write HTML-like markup directly inside JavaScript, compiled into React.createElement() calls.'},
    {q:'What is the difference between props and state?', a:'Props are passed into a component from its parent and are read-only; state is local, mutable data managed within the component.'},
    {q:'What does useEffect do?', a:'It runs side effects (data fetching, subscriptions, DOM updates) after a component renders, optionally re-running when dependencies change.'},
    {q:'Why does React need keys in lists?', a:'Keys give each list item a stable identity, letting React efficiently detect additions, removals and reorders between renders.'}
  ],
  examPrep:['High-weightage: hooks (useState/useEffect), one-way data flow, props vs state.','Practice building a small component with state and an event handler.','Review why direct state mutation is discouraged in React.']
},

MySQL: {
  lectureNotes:[
    { ch:'Chapter 1 — Querying Data', points:['SELECT col1, col2 FROM table WHERE condition ORDER BY col;','WHERE filters rows; HAVING filters groups (used with GROUP BY).','JOINs combine rows from multiple tables: INNER, LEFT, RIGHT, FULL.'] },
    { ch:'Chapter 2 — Modifying Data & Schema', points:['INSERT, UPDATE, DELETE modify data; always pair UPDATE/DELETE with a WHERE clause.','CREATE TABLE defines schema with column types and constraints (PRIMARY KEY, NOT NULL, UNIQUE).','ALTER TABLE adds/modifies columns on an existing table.'] },
    { ch:'Chapter 3 — Keys & Performance', points:['Primary keys uniquely identify rows; foreign keys enforce referential integrity between tables.','Indexes speed up lookups on frequently queried columns, at the cost of slower writes.','Transactions (BEGIN, COMMIT, ROLLBACK) group statements that must succeed or fail together.'] }
  ],
  videos:[ ['SQL Joins Masterclass','19:22','Inner, Outer, Cross Joins'], ['MySQL Indexing Explained','13:05','Speeding Up Queries'], ['Writing Efficient Queries','15:40','GROUP BY, Subqueries, Aggregates'] ],
  importantPoints:['An INNER JOIN returns only matching rows; a LEFT JOIN keeps all rows from the left table even without a match.','Normalization reduces redundancy; denormalization can improve read performance at the cost of redundancy.','GROUP BY is typically paired with aggregate functions (COUNT, SUM, AVG, MAX, MIN).','Always index columns used in WHERE, JOIN and ORDER BY clauses for large tables.','Transactions follow ACID properties: Atomicity, Consistency, Isolation, Durability.'],
  revision:['Write all four JOIN types from memory with a two-table example.','Review the difference between WHERE and HAVING.','Recall primary key vs foreign key vs unique constraint.'],
  assignments:['Write a query to find the second-highest salary in an employees table.','Design a schema for a simple library system (books, members, loans) with proper foreign keys.','Write a query using GROUP BY and HAVING to find departments with more than 5 employees.'],
  questions:['What is the difference between INNER JOIN and LEFT JOIN?','What is database normalization and why is it useful?','What are ACID properties in the context of transactions?'],
  formulas:['SELECT * FROM table WHERE col = value;','SELECT a.*, b.* FROM a JOIN b ON a.id = b.a_id;','INSERT INTO table (col1,col2) VALUES (v1,v2);','UPDATE table SET col=value WHERE id=1;'],
  cheatsheet:['SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT','COUNT(), SUM(), AVG(), MAX(), MIN()','CREATE TABLE t (id INT PRIMARY KEY, name VARCHAR(50));','CREATE INDEX idx_name ON t(name);'],
  flashcards:[
    {q:'What is a primary key?', a:'A column (or set of columns) that uniquely identifies each row in a table; it cannot be NULL or duplicated.'},
    {q:'What is a foreign key?', a:'A column that references the primary key of another table, enforcing a relationship between the two tables.'},
    {q:'Difference between WHERE and HAVING?', a:'WHERE filters individual rows before grouping; HAVING filters groups after GROUP BY has been applied.'},
    {q:'What does ACID stand for?', a:'Atomicity, Consistency, Isolation, Durability — the guarantees a database transaction provides.'},
    {q:'What is an index?', a:'A data structure (often a B-tree) that speeds up data retrieval on a column at the cost of extra storage and slower writes.'}
  ],
  examPrep:['High-weightage: JOINs, normalization, aggregate queries.','Practice writing JOIN queries on paper without an IDE.','Review how indexes affect query performance.']
},

MongoDB: {
  lectureNotes:[
    { ch:'Chapter 1 — Documents & Collections', points:['MongoDB stores data as BSON documents (JSON-like) inside collections, not rigid tables.','No fixed schema is required — documents in the same collection can have different fields.','_id is the default primary key, auto-generated as an ObjectId unless specified.'] },
    { ch:'Chapter 2 — CRUD Operations', points:['insertOne()/insertMany() add documents; find() queries with filter objects.','updateOne()/updateMany() use operators like $set, $inc, $push to modify fields.','deleteOne()/deleteMany() remove documents matching a filter.'] },
    { ch:'Chapter 3 — Modeling & Scaling', points:['Embedding nests related data in one document; referencing links via an _id (like a foreign key).','Choose embedding for data accessed together, referencing for large/independently-growing data.','Indexes and sharding help MongoDB scale horizontally across servers.'] }
  ],
  videos:[ ['MongoDB Basics','16:12','Documents & Collections'], ['CRUD Operations in MongoDB','14:38','Insert, Find, Update, Delete'], ['Schema Design Patterns','18:00','Embedding vs Referencing'] ],
  importantPoints:['MongoDB is schema-less at the database level — validation can still be enforced at the application or collection level.','Embedding improves read performance but can duplicate data; referencing normalizes but needs extra queries (or $lookup).','Aggregation pipelines ($match, $group, $sort) process data in stages, similar to SQL\'s GROUP BY + WHERE combined.','MongoDB documents are limited to 16MB in size.','Indexes in MongoDB work similarly to relational databases, speeding up queries on indexed fields.'],
  revision:['Compare embedding vs referencing with a blog-post-and-comments example.','Review the core CRUD methods and their key options (filter, update operators).','Recall what an aggregation pipeline stage does.'],
  assignments:['Design a document schema for a blog (posts with embedded comments).','Write queries to insert, find, update and delete documents in a "students" collection.','Write an aggregation pipeline to count documents grouped by a category field.'],
  questions:['What is the difference between embedding and referencing in MongoDB?','How does MongoDB differ from a traditional relational database?','What does the aggregation pipeline do?'],
  formulas:['db.users.insertOne({name:"Alex", age:20});','db.users.find({age:{$gt:18}});','db.users.updateOne({_id:id}, {$set:{age:21}});','db.users.aggregate([{$group:{_id:"$dept", count:{$sum:1}}}]);'],
  cheatsheet:['db.collection.find(filter, projection)','$set, $inc, $push, $pull','$gt, $lt, $in, $and, $or','db.collection.createIndex({field:1})'],
  flashcards:[
    {q:'What is a document in MongoDB?', a:'A JSON-like (BSON) record stored in a collection — MongoDB\'s equivalent of a row in a relational table.'},
    {q:'What is the difference between embedding and referencing?', a:'Embedding nests related data inside one document for fast reads; referencing stores an _id link to a separate document, avoiding duplication.'},
    {q:'Is MongoDB schema-less?', a:'By default yes — documents in a collection can have different fields, though schema validation rules can optionally be enforced.'},
    {q:'What is sharding?', a:'Splitting a large collection across multiple servers to scale horizontally as data grows.'}
  ],
  examPrep:['High-weightage: CRUD operations, embedding vs referencing.','Practice writing find() queries with comparison/logical operators.','Review when MongoDB is a better fit than a relational database.']
},

PostgreSQL: {
  lectureNotes:[
    { ch:'Chapter 1 — Core SQL in Postgres', points:['PostgreSQL is a fully ACID-compliant relational database using standard SQL plus extensions.','Rich native types: JSONB, ARRAY, UUID, and custom types beyond basic SQL types.','SERIAL/GENERATED columns auto-increment primary keys.'] },
    { ch:'Chapter 2 — Advanced Features', points:['JSONB columns let you store and query semi-structured data with indexing support.','Window functions (ROW_NUMBER(), RANK() OVER(...)) compute values across a set of rows.','Common Table Expressions (WITH ... AS) make complex queries more readable.'] },
    { ch:'Chapter 3 — Integrity & Performance', points:['Constraints: CHECK, UNIQUE, FOREIGN KEY enforce data integrity at the database level.','EXPLAIN ANALYZE shows the query planner\'s execution path — key for performance tuning.','Postgres supports multiple index types: B-tree (default), GIN, GiST, Hash.'] }
  ],
  videos:[ ['PostgreSQL for Beginners','17:45','Setup & Core SQL'], ['JSONB & Advanced Types','15:20','Semi-structured Data in Postgres'], ['Window Functions Explained','13:50','Ranking & Running Totals'] ],
  importantPoints:['PostgreSQL enforces strict type checking more than MySQL by default.','JSONB is stored in binary form and indexable, unlike plain JSON which is stored as text.','Window functions let you compute aggregates without collapsing rows, unlike GROUP BY.','CTEs (WITH clauses) can be recursive, useful for hierarchical data (org charts, trees).','VACUUM reclaims storage from deleted/updated rows due to Postgres\'s MVCC model.'],
  revision:['Review the difference between JSON and JSONB.','Recall window function syntax: function() OVER (PARTITION BY ... ORDER BY ...).','Practice writing a CTE to simplify a nested subquery.'],
  assignments:['Write a query using a window function to rank employees by salary within each department.','Design a table using a JSONB column to store flexible product attributes.','Write a recursive CTE to list all sub-categories of a category tree.'],
  questions:['What is the difference between JSON and JSONB in PostgreSQL?','What are window functions used for?','How does PostgreSQL\'s MVCC model work at a high level?'],
  formulas:['SELECT name, RANK() OVER (ORDER BY salary DESC) FROM employees;','WITH recent AS (SELECT * FROM orders WHERE date > now() - interval \'7 days\') SELECT * FROM recent;','CREATE TABLE t (id SERIAL PRIMARY KEY, data JSONB);'],
  cheatsheet:['SELECT ... OVER (PARTITION BY col ORDER BY col2)','WITH name AS (SELECT ...) SELECT * FROM name;','data->>\'key\' (JSONB field access as text)','EXPLAIN ANALYZE SELECT ...;'],
  flashcards:[
    {q:'What is JSONB in PostgreSQL?', a:'A binary, indexable storage format for JSON data, enabling efficient querying of semi-structured fields.'},
    {q:'What is a window function?', a:'A function that performs a calculation across a set of rows related to the current row, without collapsing them like GROUP BY does.'},
    {q:'What is a CTE?', a:'A Common Table Expression (WITH clause) — a named temporary result set that makes complex queries more readable, and can be recursive.'},
    {q:'What does EXPLAIN ANALYZE do?', a:'It shows the actual execution plan and timing PostgreSQL used for a query, helping diagnose performance issues.'}
  ],
  examPrep:['High-weightage: window functions, CTEs, JSONB.','Practice converting a nested subquery into a CTE.','Review how Postgres differs from MySQL (types, strictness, features).']
},

DBMS: {
  lectureNotes:[
    { ch:'Chapter 1 — ER Modeling', points:['Entities become tables, attributes become columns, relationships link tables via keys.','Cardinality describes relationship types: one-to-one, one-to-many, many-to-many.','Many-to-many relationships need a junction/bridge table.'] },
    { ch:'Chapter 2 — Normalization', points:['1NF: atomic column values, no repeating groups.','2NF: 1NF + no partial dependency on part of a composite key.','3NF: 2NF + no transitive dependency; BCNF is a stricter version of 3NF.'] },
    { ch:'Chapter 3 — Transactions & Concurrency', points:['ACID: Atomicity, Consistency, Isolation, Durability guarantee reliable transactions.','Isolation levels (Read Committed, Serializable, etc.) trade off consistency vs performance.','Deadlocks occur when transactions wait on each other\'s locks in a cycle.'] }
  ],
  videos:[ ['ER Diagrams Explained','12:55','Entity-Relationship Modeling'], ['Normalization Walkthrough','15:08','1NF to BCNF'], ['Transactions & ACID','11:22','Reliable Database Operations'] ],
  importantPoints:['Normalization reduces redundancy and update anomalies, but can require more JOINs at query time.','A composite key is made of two or more columns together forming a primary key.','Database views are virtual tables defined by a stored query.','Indexes dramatically speed up reads but slow down writes slightly.','Referential integrity ensures foreign key values always match an existing primary key.'],
  revision:['Walk through normalizing an unnormalized table step by step to 3NF.','Review the differences between 2NF and 3NF with an example.','Recall the four ACID properties and why each matters.'],
  assignments:['Design an ER diagram for a university system (students, courses, enrollments).','Normalize a given denormalized table up to 3NF, showing each step.','Explain, with an example, how a deadlock could occur between two transactions.'],
  questions:['What is the difference between 2NF and 3NF?','What are ACID properties?','What is a composite key, and when would you use one?'],
  formulas:['1NF → atomic values, no repeating groups','2NF → 1NF + no partial dependency','3NF → 2NF + no transitive dependency','ACID → Atomicity, Consistency, Isolation, Durability'],
  cheatsheet:['Entity → table, Attribute → column','PK uniquely identifies a row; FK references another table\'s PK','View = CREATE VIEW v AS SELECT ...','Deadlock = circular wait on locks'],
  flashcards:[
    {q:'What is normalization?', a:'The process of organizing database tables to reduce redundancy and avoid update/insert/delete anomalies.'},
    {q:'What is 3NF?', a:'Third Normal Form — a table is in 2NF and has no transitive dependency (non-key columns don\'t depend on other non-key columns).'},
    {q:'What is a transaction?', a:'A sequence of database operations treated as a single unit of work that either fully completes (commits) or fully fails (rolls back).'},
    {q:'What is referential integrity?', a:'A rule ensuring foreign key values always correspond to an existing primary key value in the referenced table.'}
  ],
  examPrep:['High-weightage: normalization steps, ER modeling, ACID.','Practice normalizing a sample table from scratch, showing all steps.','Review transaction isolation levels and deadlock scenarios.']
},

OS: {
  lectureNotes:[
    { ch:'Chapter 1 — Processes & Threads', points:['A process is a program in execution with its own memory space; a thread is a lighter execution unit within a process.','Process states: New → Ready → Running → Waiting → Terminated.','Context switching saves/restores a process\'s state (PCB) when the CPU changes tasks.'] },
    { ch:'Chapter 2 — CPU Scheduling', points:['FCFS (First-Come-First-Served): simple but can cause long wait times (convoy effect).','SJF (Shortest Job First): optimal average wait time, but can starve long jobs.','Round Robin: time-sliced, fair for interactive systems, avoids starvation.'] },
    { ch:'Chapter 3 — Memory & Storage', points:['Paging divides memory into fixed-size pages/frames to avoid external fragmentation.','Virtual memory lets processes use more memory than physically available via swapping.','File systems organize storage into files/directories with metadata (inodes, permissions).'] },
    { ch:'Chapter 4 — Synchronization & Deadlock', points:['Race conditions occur when multiple threads access shared data without synchronization.','Mutexes/semaphores coordinate access to critical sections.','Deadlock requires four conditions simultaneously: mutual exclusion, hold-and-wait, no preemption, circular wait.'] }
  ],
  videos:[ ['CPU Scheduling Algorithms','20:11','FCFS, SJF, RR'], ['Memory Management','17:36','Paging & Segmentation'], ['Deadlocks Explained','13:47','Detection & Prevention'] ],
  importantPoints:['Thrashing happens when a system spends more time swapping pages than doing useful work.','Semaphores can allow multiple threads into a section (counting); mutexes allow only one (binary).','Thread switching is cheaper than process switching since threads share memory space.','Belady\'s anomaly: more page frames can sometimes increase page faults with certain algorithms.','The scheduler aims to balance throughput, turnaround time, waiting time and response time.'],
  revision:['Trace a Gantt chart for FCFS, SJF and Round Robin on the same process set.','Review the four necessary conditions for deadlock, and how removing one prevents it.','Recall the difference between paging and segmentation.'],
  assignments:['Simulate FCFS, SJF and Round Robin scheduling and compare average waiting time.','Write a program demonstrating a race condition and fix it using a mutex.','Explain the Banker\'s Algorithm for deadlock avoidance with a worked example.'],
  questions:['Compare FCFS and Round Robin scheduling.','What are the four necessary conditions for deadlock?','What is thrashing, and how can it be avoided?','Difference between a process and a thread?'],
  formulas:['Average Waiting Time = Σ(waiting time of each process) / n','Turnaround Time = Completion Time − Arrival Time','Page fault rate = faults / total memory accesses'],
  cheatsheet:['Process states: New → Ready → Running → Waiting → Terminated','Scheduling: FCFS, SJF, Priority, Round Robin','Deadlock conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait','Memory: Paging, Segmentation, Virtual Memory'],
  flashcards:[
    {q:'What is a deadlock?', a:'A state where processes wait on each other in a cycle, so none can proceed — requires mutual exclusion, hold-and-wait, no preemption and circular wait simultaneously.'},
    {q:'What is thrashing?', a:'Excessive paging activity where the system spends more time swapping pages in/out than executing processes.'},
    {q:'Difference between a process and a thread?', a:'A process has its own independent memory space; threads are lighter-weight units within a process that share its memory.'},
    {q:'What is a context switch?', a:'The act of saving the state of a running process/thread and loading another, allowing the CPU to multitask.'},
    {q:'What is virtual memory?', a:'A technique that lets processes use more memory than physically available by swapping data between RAM and disk.'}
  ],
  examPrep:['High-weightage: CPU scheduling algorithms, deadlock, memory management.','Practice drawing Gantt charts for different scheduling algorithms.','Be ready to explain the four deadlock conditions with an example.','Review paging vs segmentation differences.']
},

CN: {
  lectureNotes:[
    { ch:'Chapter 1 — Models & Layers', points:['The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.','TCP/IP is the practical 4-layer model actually used on the internet.','Each layer adds its own header as data moves down the stack (encapsulation).'] },
    { ch:'Chapter 2 — Transport & Addressing', points:['TCP is connection-oriented and reliable; UDP is connectionless and faster but unreliable.','IP addresses identify devices on a network; subnetting divides networks into smaller segments.','Ports identify specific services/processes on a device (e.g. 80 for HTTP, 443 for HTTPS).'] },
    { ch:'Chapter 3 — Routing & Application Protocols', points:['Routers forward packets between networks using routing tables and protocols (e.g. OSPF, BGP).','DNS translates domain names into IP addresses.','HTTP/HTTPS, FTP, SMTP are common application-layer protocols.'] }
  ],
  videos:[ ['OSI Model in 10 Minutes','9:58','7 Layers Explained'], ['TCP vs UDP','12:20','Reliable vs Fast'], ['Routing Protocols Overview','16:05','Distance Vector & Link State'] ],
  importantPoints:['The 3-way TCP handshake (SYN, SYN-ACK, ACK) establishes a reliable connection before data transfer.','Subnet masks determine which part of an IP address is the network vs host portion.','DNS resolution typically goes: browser cache → OS cache → resolver → root/TLD/authoritative servers.','HTTPS adds TLS/SSL encryption on top of HTTP for secure communication.','NAT (Network Address Translation) lets multiple devices share a single public IP address.'],
  revision:['Recite all 7 OSI layers in order, with one protocol/example per layer.','Compare TCP and UDP use cases (file transfer vs video streaming).','Review how DNS resolution works end-to-end.'],
  assignments:['Diagram the TCP 3-way handshake and explain each step.','Research and explain how NAT allows a home network to share one public IP.','Compare and contrast HTTP and HTTPS, including the role of TLS.'],
  questions:['What is the difference between TCP and UDP?','Explain how DNS resolves a domain name to an IP address.','What is subnetting and why is it used?'],
  formulas:['Subnet mask example: 255.255.255.0 = /24 → 256 addresses','TCP handshake: SYN → SYN-ACK → ACK','Common ports: HTTP 80, HTTPS 443, FTP 21, SSH 22'],
  cheatsheet:['OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application','TCP = reliable, connection-oriented | UDP = fast, connectionless','DNS: domain name → IP address','Router = forwards between networks | Switch = forwards within a network'],
  flashcards:[
    {q:'How many layers does the OSI model have?', a:'Seven: Physical, Data Link, Network, Transport, Session, Presentation and Application.'},
    {q:'TCP vs UDP — key difference?', a:'TCP is connection-oriented and guarantees reliable, ordered delivery; UDP is connectionless, faster, but doesn\'t guarantee delivery.'},
    {q:'What does DNS do?', a:'It translates human-readable domain names (like example.com) into IP addresses computers use to locate each other.'},
    {q:'What is the TCP 3-way handshake?', a:'The SYN, SYN-ACK, ACK exchange that establishes a reliable connection between client and server before data transfer begins.'},
    {q:'What is the difference between a router and a switch?', a:'A switch forwards data within a single local network; a router forwards data between different networks.'}
  ],
  examPrep:['High-weightage: OSI layers, TCP vs UDP, DNS resolution.','Practice diagramming the TCP handshake and OSI encapsulation.','Review common port numbers and their protocols.']
},

AIML: {
  lectureNotes:[
    { ch:'Chapter 1 — ML Foundations', points:['Supervised learning learns from labeled data (classification, regression); unsupervised finds patterns in unlabeled data (clustering).','A model is trained on a training set, validated, and evaluated on an unseen test set.','Overfitting: model memorizes training data but performs poorly on new data; underfitting: model is too simple to capture patterns.'] },
    { ch:'Chapter 2 — Core Algorithms', points:['Linear/Logistic Regression: predicting continuous values / binary outcomes.','Decision Trees & Random Forests: rule-based splits, ensembles reduce overfitting.','k-Nearest Neighbors, k-Means: distance-based classification and clustering.'] },
    { ch:'Chapter 3 — Evaluation & Practice', points:['Accuracy, precision, recall and F1-score each highlight different error trade-offs.','Cross-validation gives a more reliable performance estimate than a single train/test split.','Feature scaling (normalization/standardization) matters for distance-based algorithms.'] }
  ],
  videos:[ ['Machine Learning Basics','18:40','Supervised vs Unsupervised'], ['Linear & Logistic Regression','15:55','Core ML Algorithms'], ['Model Evaluation Metrics','12:10','Precision, Recall, F1-score'] ],
  importantPoints:['The bias-variance trade-off: simple models underfit (high bias), complex models overfit (high variance).','Precision matters when false positives are costly; recall matters when false negatives are costly.','Feature engineering often impacts model performance more than algorithm choice.','Regularization (L1/L2) penalizes large weights to reduce overfitting.','A confusion matrix breaks predictions into true/false positives/negatives.'],
  revision:['Review precision vs recall with a real-world example (e.g. spam detection).','Compare supervised, unsupervised and reinforcement learning with one example each.','Recall why cross-validation gives a more trustworthy performance estimate.'],
  assignments:['Train a simple linear regression model to predict house prices from a small dataset.','Implement k-Nearest Neighbors from scratch for a classification task.','Compute precision, recall and F1-score for a given confusion matrix by hand.'],
  questions:['What is the difference between supervised and unsupervised learning?','Explain overfitting and two ways to reduce it.','What is the difference between precision and recall?'],
  formulas:['Precision = TP / (TP + FP)','Recall = TP / (TP + FN)','F1-score = 2 × (Precision × Recall) / (Precision + Recall)','Linear regression: y = mx + c (minimizing squared error)'],
  cheatsheet:['Supervised: regression, classification (labeled data)','Unsupervised: clustering, dimensionality reduction (unlabeled data)','Overfitting fix: regularization, more data, simpler model, cross-validation','Confusion matrix: TP, FP, TN, FN'],
  flashcards:[
    {q:'What is overfitting?', a:'When a model learns the training data too closely (including noise), performing well on training data but poorly on unseen data.'},
    {q:'Difference between supervised and unsupervised learning?', a:'Supervised learning trains on labeled data with known outputs; unsupervised learning finds patterns/structure in unlabeled data.'},
    {q:'What is cross-validation?', a:'A technique that splits data into multiple train/test folds to get a more reliable estimate of model performance.'},
    {q:'What is a confusion matrix?', a:'A table showing true positives, false positives, true negatives and false negatives for a classification model.'},
    {q:'What is regularization?', a:'A technique (like L1/L2 penalties) that discourages overly complex models by penalizing large weight values, reducing overfitting.'}
  ],
  examPrep:['High-weightage: supervised vs unsupervised, overfitting, evaluation metrics.','Practice computing precision/recall/F1 from a confusion matrix.','Review the bias-variance trade-off with examples.']
},

DL: {
  lectureNotes:[
    { ch:'Chapter 1 — Neural Network Basics', points:['A neural network is layers of neurons, each applying weights, a bias and an activation function.','Activation functions (ReLU, sigmoid, softmax) introduce non-linearity so networks can learn complex patterns.','Forward propagation computes predictions; backpropagation computes gradients to update weights.'] },
    { ch:'Chapter 2 — Training Deep Networks', points:['Gradient descent (and variants like Adam) updates weights to minimize a loss function.','Learning rate controls step size — too high diverges, too low trains slowly.','Dropout and batch normalization help stabilize training and reduce overfitting.'] },
    { ch:'Chapter 3 — Architectures', points:['CNNs (Convolutional Neural Networks) excel at image data via convolution + pooling layers.','RNNs/LSTMs process sequential data (text, time series) by maintaining hidden state.','Transformers use self-attention and now power most state-of-the-art NLP models.'] }
  ],
  videos:[ ['Neural Networks Explained','21:15','Forward & Backpropagation'], ['Convolutional Neural Networks','19:30','CNNs for Image Data'], ['Intro to Transformers','17:50','Attention Mechanism Basics'] ],
  importantPoints:['Backpropagation uses the chain rule to compute how much each weight contributed to the error.','Vanishing/exploding gradients can make very deep networks hard to train without techniques like batch norm or residual connections.','CNNs use shared filters (kernels) to detect local patterns like edges and textures.','Transfer learning reuses a pretrained model\'s learned features for a new, related task.','The loss function (e.g. cross-entropy, MSE) defines what "better" means during training.'],
  revision:['Walk through forward propagation for a tiny 2-layer network by hand.','Review why ReLU is preferred over sigmoid in hidden layers of deep networks.','Recall the difference between CNNs, RNNs and Transformers and when to use each.'],
  assignments:['Build a simple feedforward neural network (conceptually or in code) to classify a small dataset.','Explain, step by step, how backpropagation updates one weight in a 2-layer network.','Compare CNN and RNN architectures for a given problem (image vs sequence data).'],
  questions:['What is backpropagation and why is it needed?','Why do CNNs work well for image data?','What problem do Transformers solve better than RNNs?'],
  formulas:['Neuron output: y = activation(Σ(w·x) + b)','Loss (MSE): (1/n)Σ(y_pred − y_actual)²','Gradient descent update: w = w − learning_rate × gradient'],
  cheatsheet:['Activation functions: ReLU, Sigmoid, Softmax, Tanh','CNN: Convolution → Pooling → Fully Connected','RNN/LSTM: sequential data, maintains hidden state','Transformer: self-attention, parallelizable, powers modern NLP'],
  flashcards:[
    {q:'What is backpropagation?', a:'The algorithm that computes gradients of the loss with respect to each weight using the chain rule, enabling gradient descent to update them.'},
    {q:'Why use ReLU instead of sigmoid in hidden layers?', a:'ReLU avoids the vanishing gradient problem for positive inputs and is computationally cheaper, helping deep networks train faster.'},
    {q:'What is a CNN good for?', a:'Image and grid-like data — convolutional filters detect local spatial patterns like edges, textures and shapes.'},
    {q:'What is the attention mechanism?', a:'A technique that lets a model weigh the importance of different input elements relative to each other, core to Transformer architectures.'},
    {q:'What is transfer learning?', a:'Reusing a model pretrained on a large dataset as a starting point for a new, related task, saving time and data.'}
  ],
  examPrep:['High-weightage: backpropagation, CNN architecture, activation functions.','Practice explaining forward and backward pass with a tiny example network.','Review the differences between CNN, RNN and Transformer architectures.']
},

Math: {
  lectureNotes:[
    { ch:'Chapter 1 — Discrete Mathematics', points:['Set theory, propositional logic and Boolean algebra underpin digital circuits and algorithms.','Permutations (order matters) vs combinations (order doesn\'t) are core to counting problems.','Graph theory (nodes, edges) models networks, relationships and is foundational to many algorithms.'] },
    { ch:'Chapter 2 — Linear Algebra & Probability', points:['Matrices and vectors represent and transform data — essential for graphics and machine learning.','Determinants indicate whether a matrix is invertible; eigenvalues/eigenvectors describe transformations.','Probability distributions model uncertainty; expectation and variance summarize them.'] },
    { ch:'Chapter 3 — Calculus Essentials', points:['Derivatives measure rate of change — the basis of optimization (e.g. gradient descent).','Integrals measure accumulation/area under a curve.','Limits formalize the idea of a function approaching a value, underlying both derivatives and integrals.'] }
  ],
  videos:[ ['Matrices & Determinants','14:00','Linear Algebra Basics'], ['Probability Foundations','18:44','Combinatorics & Distributions'], ['Limits and Derivatives','11:30','Calculus Essentials'] ],
  importantPoints:['Discrete math (logic, sets, graphs) is the mathematical backbone of computer science and algorithm design.','A matrix is invertible only if its determinant is non-zero.','Combinatorics (permutations/combinations) underlies probability calculations and algorithm complexity analysis.','Gradient descent in machine learning directly uses derivatives to minimize a loss function.','Big-O notation itself is a mathematical tool for describing growth rates of functions.'],
  revision:['Practice converting between permutations and combinations problems.','Review matrix multiplication rules and when it\'s defined.','Recall the derivative and integral of common functions (x^n, e^x, sin x).'],
  assignments:['Compute the determinant and inverse of a given 3×3 matrix.','Solve a probability problem involving combinations (e.g. choosing a committee).','Find the derivative of a polynomial and use it to locate a local minimum.'],
  questions:['What is the difference between a permutation and a combination?','Why must a matrix have a non-zero determinant to be invertible?','How are derivatives used in optimizing machine learning models?'],
  formulas:['Permutations: nPr = n! / (n−r)!','Combinations: nCr = n! / (r!(n−r)!)','Derivative of xⁿ: n·x^(n−1)','P(A∪B) = P(A) + P(B) − P(A∩B)'],
  cheatsheet:['n! = n×(n−1)×...×1','Matrix multiplication: (AB)ᵢⱼ = Σ Aᵢₖ·Bₖⱼ','Expectation: E[X] = Σ x·P(x)','Limit notation: lim(x→a) f(x)'],
  flashcards:[
    {q:'What is the difference between permutations and combinations?', a:'Permutations count arrangements where order matters; combinations count selections where order doesn\'t matter.'},
    {q:'What does it mean for a matrix to be invertible?', a:'Its determinant is non-zero, meaning the matrix represents a transformation that can be reversed.'},
    {q:'What is a derivative, intuitively?', a:'The instantaneous rate of change of a function — the slope of the tangent line at a given point.'},
    {q:'What is the expected value of a random variable?', a:'The long-run average outcome, computed as the sum of each value weighted by its probability.'}
  ],
  examPrep:['High-weightage: permutations/combinations, matrices, derivatives.','Practice solving counting problems with clear step-by-step reasoning.','Review basic differentiation rules — they come up constantly in applied CS topics.']
}

};

/* ============================================================
   Real, verified YouTube videos (freeCodeCamp.org and similar
   reputable channels) for the subjects below — confirmed via
   freeCodeCamp's own published articles linking each video.
   Subjects not listed here open a live YouTube search instead
   of risking an embed with an unverified video ID.
   ============================================================ */
export const VERIFIED_VIDEO_IDS = {
  Python: 'rfscVS0vtbw',   // freeCodeCamp — Learn Python, Full Course for Beginners
  Java:   'A74TOX803D0',   // freeCodeCamp — Learn Java Programming (version 17)
  C:      'PaPN51Mm5qQ',   // freeCodeCamp — Complete C Programming Course with Dr. Chuck
  Cpp:    '8jLOx1hD3_o',   // freeCodeCamp — Complete C++ Course
  HTML:   'mU6anWqZJcc',   // freeCodeCamp — Learn HTML and CSS, 11 hour course
  CSS:    'mU6anWqZJcc',   // freeCodeCamp — Learn HTML and CSS, 11 hour course
  JS:     'PkZNo7MFNFg',   // freeCodeCamp — Learn JavaScript, Full Course for Beginners
  React:  'u6gSSpfsoOQ',   // freeCodeCamp — Learn React from Three All-Star Instructors
  MySQL:  'HXV3zeQKqGY'    // freeCodeCamp — SQL Tutorial, Full Database Course for Beginners
};
