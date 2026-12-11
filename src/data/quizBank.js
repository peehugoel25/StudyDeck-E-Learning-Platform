export const QUIZ_BANK = {
  Java: [
    { q:'Which keyword is used to inherit a class in Java?', options:['implements','extends','inherits','super'], answer:1 },
    { q:'Which of these is NOT an OOP pillar?', options:['Encapsulation','Polymorphism','Compilation','Inheritance'], answer:2 },
    { q:'What does JVM stand for?', options:['Java Virtual Machine','Java Verified Method','Java Variable Manager','Joint Virtual Machine'], answer:0 },
    { q:'Which collection does not allow duplicates?', options:['ArrayList','LinkedList','HashSet','Vector'], answer:2 },
    { q:'Which block always executes in exception handling?', options:['try','catch','finally','throw'], answer:2 }
  ],
  DS: [
    { q:'Which data structure uses FIFO order?', options:['Stack','Queue','Tree','Graph'], answer:1 },
    { q:'What is the time complexity of binary search?', options:['O(n)','O(n log n)','O(log n)','O(1)'], answer:2 },
    { q:'Which traversal visits the root first?', options:['In-order','Pre-order','Post-order','Level-order'], answer:1 },
    { q:'A graph with no cycles is called a...', options:['Tree','Mesh','Loop','Ring'], answer:0 },
    { q:'Which sort has the best average time complexity?', options:['Bubble Sort','Selection Sort','Merge Sort','Insertion Sort'], answer:2 }
  ],
  DBMS: [
    { q:'What does SQL stand for?', options:['Structured Query Language','Sequential Query Language','Simple Query Logic','Structured Question Language'], answer:0 },
    { q:'Which normal form removes transitive dependency?', options:['1NF','2NF','3NF','0NF'], answer:2 },
    { q:'Which key uniquely identifies a row?', options:['Foreign Key','Primary Key','Candidate Key','Super Key'], answer:1 },
    { q:'JOIN that returns only matching rows is called?', options:['LEFT JOIN','RIGHT JOIN','INNER JOIN','FULL JOIN'], answer:2 },
    { q:'ACID stands for Atomicity, Consistency, Isolation and...', options:['Durability','Deployment','Dependency','Distribution'], answer:0 }
  ],
  OS: [
    { q:'Which scheduling algorithm can cause starvation?', options:['Round Robin','FCFS','Priority Scheduling','None'], answer:2 },
    { q:'What manages hardware resources directly?', options:['Compiler','Kernel','Application','Shell'], answer:1 },
    { q:'Which is NOT a process state?', options:['Ready','Running','Compiling','Waiting'], answer:2 },
    { q:'Virtual memory uses which technique?', options:['Paging','Caching','Buffering','Streaming'], answer:0 },
    { q:'A deadlock requires all EXCEPT which condition?', options:['Mutual Exclusion','Preemption','Hold and Wait','Circular Wait'], answer:1 }
  ],
  CN: [
    { q:'How many layers does the OSI model have?', options:['5','6','7','8'], answer:2 },
    { q:'Which protocol is connectionless?', options:['TCP','UDP','FTP','HTTP'], answer:1 },
    { q:'What does DNS resolve domain names to?', options:['MAC addresses','IP addresses','Port numbers','URLs'], answer:1 },
    { q:'Which device operates at the network layer?', options:['Switch','Hub','Router','Repeater'], answer:2 },
    { q:'HTTP typically uses which port?', options:['21','25','80','110'], answer:2 }
  ],
  Math: [
    { q:'What is the derivative of x²?', options:['x','2x','x²','2'], answer:1 },
    { q:'What is the determinant used for?', options:['Solving matrix invertibility','Finding averages','Sorting numbers','Measuring angles'], answer:0 },
    { q:'A discrete probability distribution sums to?', options:['0','0.5','1','100'], answer:2 },
    { q:'What is the identity matrix\'s diagonal made of?', options:['0s','1s','-1s','Random numbers'], answer:1 },
    { q:'What is the integral of a constant "c"?', options:['c','cx + C','x + c','0'], answer:1 }
  ],
  Web: [
    { q:'Which CSS property creates flexible layouts?', options:['position','display: flex','float','clear'], answer:1 },
    { q:'Which tag defines the largest heading?', options:['<h6>','<heading>','<h1>','<head>'], answer:2 },
    { q:'Which keyword declares a block-scoped variable?', options:['var','let','global','static'], answer:1 },
    { q:'What does DOM stand for?', options:['Document Object Model','Data Object Method','Document Order Model','Display Object Model'], answer:0 },
    { q:'Which unit is relative to the viewport width?', options:['px','em','vw','pt'], answer:2 }
  ],
  Python: [
    { q:'Which symbol starts a comment in Python?', options:['//','#','--','/*'], answer:1 },
    { q:'Which data type is immutable?', options:['list','dict','tuple','set'], answer:2 },
    { q:'What does len() return for a string?', options:['Its length','Its type','Its index','Its value'], answer:0 },
    { q:'Which keyword defines a function?', options:['func','def','function','lambda'], answer:1 },
    { q:'Which method adds an item to a list?', options:['add()','append()','push()','insert_end()'], answer:1 }
  ],
  C: [
    { q:'Which operator is used to get a variable\'s address?', options:['*','&','#','%'], answer:1 },
    { q:'Which function dynamically allocates memory?', options:['malloc()','new()','alloc()','create()'], answer:0 },
    { q:'What does a NULL pointer point to?', options:['0','Nothing valid','The heap','The stack'], answer:1 },
    { q:'Which header is needed for printf()?', options:['<stdlib.h>','<string.h>','<stdio.h>','<math.h>'], answer:2 },
    { q:'What is the size of a char in C (typically)?', options:['1 byte','2 bytes','4 bytes','8 bytes'], answer:0 }
  ],
  Cpp: [
    { q:'Which keyword creates a pure virtual function?', options:['abstract','virtual ... = 0','pure','override'], answer:1 },
    { q:'Which STL container stores unique sorted keys?', options:['vector','set','list','stack'], answer:1 },
    { q:'What does RAII stand for the idea of?', options:['Resource tied to object lifetime','Random Access Iterator Interface','Runtime Allocation Index','Recursive Array Index Iteration'], answer:0 },
    { q:'Which operator can be overloaded to customize addition?', options:['+','->','::','sizeof'], answer:0 },
    { q:'What does "auto" do in modern C++?', options:['Declares a global variable','Infers the variable\'s type','Marks a function virtual','Allocates heap memory'], answer:1 }
  ],
  OOP: [
    { q:'Which pillar focuses on hiding internal state?', options:['Inheritance','Encapsulation','Polymorphism','Abstraction'], answer:1 },
    { q:'Overloading is resolved at which time?', options:['Compile time','Run time','Link time','Never'], answer:0 },
    { q:'"has-a" relationship best describes...', options:['Inheritance','Composition','Polymorphism','Encapsulation'], answer:1 },
    { q:'Overriding requires the method signature to be...', options:['Different','The same','Shorter','Private'], answer:1 },
    { q:'Which is NOT one of the four OOP pillars?', options:['Encapsulation','Compilation','Inheritance','Polymorphism'], answer:1 }
  ],
  HTML: [
    { q:'Which tag is used for the largest heading?', options:['<h6>','<heading>','<h1>','<head>'], answer:2 },
    { q:'What does the "alt" attribute provide?', options:['A link target','Alternative text for images','A CSS class','A script reference'], answer:1 },
    { q:'Which tag defines navigation links?', options:['<nav>','<navigation>','<menu>','<links>'], answer:0 },
    { q:'Which input type validates an email format?', options:['type="text"','type="email"','type="string"','type="mail"'], answer:1 },
    { q:'What does the viewport meta tag control?', options:['Page title','Mobile scaling/display','Link color','Font family'], answer:1 }
  ],
  CSS: [
    { q:'Which property creates a flexible single-axis layout?', options:['display:block','display:flex','position:absolute','float:left'], answer:1 },
    { q:'What does box-sizing:border-box include in width?', options:['Only content','Content + padding + border','Only margin','Nothing'], answer:1 },
    { q:'Which unit is relative to the root font size?', options:['em','rem','px','vh'], answer:1 },
    { q:'Which selector has the highest specificity?', options:['Element','Class','ID','Universal (*)'], answer:2 },
    { q:'Which property is best for animating smoothly for performance?', options:['width','transform','top','margin'], answer:1 }
  ],
  JS: [
    { q:'Which keyword declares a block-scoped variable?', options:['var','let','global','static'], answer:1 },
    { q:'What does === check that == does not?', options:['Nothing extra','Type, not just value','Only value','Memory address'], answer:1 },
    { q:'What is a closure?', options:['A loop construct','A function remembering its outer scope','A CSS property','A type of array'], answer:1 },
    { q:'Which method converts a JSON string into an object?', options:['JSON.stringify()','JSON.parse()','JSON.object()','JSON.toObj()'], answer:1 },
    { q:'What does the event loop help JavaScript do?', options:['Compile faster','Handle async code on a single thread','Style the DOM','Define classes'], answer:1 }
  ],
  React: [
    { q:'What does useState return?', options:['A single value','[value, setterFunction]','An object only','A promise'], answer:1 },
    { q:'When does useEffect run by default?', options:['Before render','After every render','Only once ever','Never'], answer:1 },
    { q:'What is JSX?', options:['A database query language','HTML-like syntax inside JavaScript','A CSS framework','A testing library'], answer:1 },
    { q:'Why does React need a "key" prop in lists?', options:['For styling','To help React track list items between renders','It\'s required by HTML','To sort the array'], answer:1 },
    { q:'Props in React are...', options:['Mutable by the child','Read-only in the child component','Only strings','CSS variables'], answer:1 }
  ],
  MySQL: [
    { q:'Which JOIN returns only matching rows from both tables?', options:['LEFT JOIN','RIGHT JOIN','INNER JOIN','FULL JOIN'], answer:2 },
    { q:'Which clause filters grouped results?', options:['WHERE','HAVING','GROUP BY','ORDER BY'], answer:1 },
    { q:'What does a PRIMARY KEY guarantee?', options:['Fast writes only','Uniqueness and non-null values','Automatic backups','Encrypted storage'], answer:1 },
    { q:'Which statement removes rows from a table?', options:['DROP','DELETE','REMOVE','CLEAR'], answer:1 },
    { q:'What does an index primarily improve?', options:['Write speed','Read/query speed','Storage compression','Table relationships'], answer:1 }
  ],
  MongoDB: [
    { q:'What format does MongoDB store documents in?', options:['CSV','BSON (JSON-like)','XML','Plain text'], answer:1 },
    { q:'What is the default unique identifier field?', options:['id','_id','uid','key'], answer:1 },
    { q:'Which operator updates a field\'s value?', options:['$set','$get','$update','$field'], answer:0 },
    { q:'Embedding is generally preferred when...', options:['Data is accessed together frequently','Data is huge and independent','You need strict schemas','Never'], answer:0 },
    { q:'What does sharding help with?', options:['Styling documents','Scaling horizontally across servers','Encrypting data','Writing queries'], answer:1 }
  ],
  PostgreSQL: [
    { q:'What does JSONB offer over plain JSON in Postgres?', options:['Nothing different','Binary storage that\'s indexable','Smaller text size only','It\'s not supported'], answer:1 },
    { q:'What do window functions let you do?', options:['Only filter rows','Compute values across rows without collapsing them','Delete rows','Create indexes'], answer:1 },
    { q:'What does a CTE (WITH clause) help with?', options:['Making complex queries more readable','Deleting tables','Creating users','Compressing data'], answer:0 },
    { q:'What does EXPLAIN ANALYZE show?', options:['Table schema','The query\'s actual execution plan and timing','User permissions','Backup status'], answer:1 },
    { q:'PostgreSQL is what type of database?', options:['Pure NoSQL','Relational (and more)','File-based only','In-memory only'], answer:1 }
  ],
  AIML: [
    { q:'Supervised learning requires...', options:['Labeled data','No data at all','Only images','Only text'], answer:0 },
    { q:'What does overfitting mean?', options:['Model is too simple','Model memorizes training data, performs poorly on new data','Model trains too fast','Model has no parameters'], answer:1 },
    { q:'Precision measures...', options:['TP / (TP+FN)','TP / (TP+FP)','All correct predictions','Training time'], answer:1 },
    { q:'What is k-Means used for?', options:['Classification only','Clustering (unsupervised)','Regression only','Text formatting'], answer:1 },
    { q:'Cross-validation helps you...', options:['Get a more reliable performance estimate','Train faster always','Avoid collecting data','Skip testing'], answer:0 }
  ],
  DL: [
    { q:'What does backpropagation compute?', options:['Random weights','Gradients to update weights via the chain rule','The dataset size','The learning rate only'], answer:1 },
    { q:'Which activation function is most common in modern hidden layers?', options:['Sigmoid','ReLU','Step function','None'], answer:1 },
    { q:'CNNs are especially well-suited for...', options:['Tabular data','Image/grid-like data','Plain text only','Audio only'], answer:1 },
    { q:'What do Transformers rely on?', options:['Convolution only','Self-attention','Random sampling','Manual rules'], answer:1 },
    { q:'What is transfer learning?', options:['Training from scratch every time','Reusing a pretrained model for a new task','Deleting old models','A type of loss function'], answer:1 }
  ]
};
