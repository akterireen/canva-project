window.SkillLabData = (() => {

    const levelOptions = {
      japanese: [
        ["N5 · Beginner", "N4 · Elementary", "N3 · Intermediate", "N2 · Upper intermediate", "N1 · Advanced"],
        ["Beginner", "Elementary", "Intermediate", "Upper intermediate", "Advanced"]
      ],
      english: [
        ["Band 4-5 · Foundation", "Band 5-6 · Developing", "Band 6-7 · Competent", "Band 7-8 · Strong", "Band 8-9 · Expert"],
        ["Foundation", "Developing", "Competent", "Strong", "Expert"]
      ],
      programming: [
        ["Beginner", "Intermediate", "Advanced"],
        ["Beginner", "Intermediate", "Advanced"]
      ]
    };
    const bank = {
      japanese: {
        beginner: [
          ["おはようございます", "What does this greeting mean?", ["Good morning", "Good night", "Thank you", "Goodbye"], 0, "A polite way to say “good morning.”"],
          ["ねこ", "What does this word mean?", ["Dog", "Cat", "Bird", "Fish"], 1, "ねこ (neko) means “cat.”"],
          ["ありがとう", "What does this phrase mean?", ["Excuse me", "Please", "Thank you", "I'm sorry"], 2, "ありがとう (arigatou) means “thank you.”"],
          ["みず", "What does this word mean?", ["Water", "Tea", "Food", "Coffee"], 0, "みず (mizu) means “water.”"],
          ["わたしは学生です。", "Choose the best translation.", ["I am a student.", "I like studying.", "Where is the school?", "That student is here."], 0, "わたしは学生です means “I am a student.”"],
          ["すみません", "What is a common meaning?", ["Congratulations", "Excuse me / I'm sorry", "See you tomorrow", "You're welcome"], 1, "すみません can mean “excuse me” or “I'm sorry.”"],
          ["いぬ", "What does this word mean?", ["Cat", "Horse", "Dog", "Rabbit"], 2, "いぬ (inu) means “dog.”"],
          ["これは本です。", "Choose the best translation.", ["This is a book.", "I read this book.", "Where is my book?", "That book is new."], 0, "これは本です means “This is a book.”"],
          ["こんばんは", "When do you use this greeting?", ["In the morning", "In the evening", "At lunchtime", "When leaving"], 1, "こんばんは (konbanwa) is an evening greeting: “good evening.”"],
          ["はい", "What does this word usually mean?", ["No", "Maybe", "Yes", "Hello"], 2, "はい (hai) means “yes.”"]
        ],
        elementary: [
          ["昨日、映画を見ました。", "Choose the best translation.", ["I will watch a movie tomorrow.", "I watched a movie yesterday.", "I watch movies every day.", "I want to see that movie."], 1, "昨日 means yesterday; 見ました is the polite past of “see/watch.”"],
          ["駅まで歩いて十分です。", "How long does it take to walk to the station?", ["Five minutes", "Ten minutes", "Twenty minutes", "One hour"], 1, "十分 (じゅっぷん) means ten minutes."],
          ["この本はあの本より安いです。", "Which book is cheaper?", ["This book", "That book", "They cost the same", "It isn't clear"], 0, "より marks the comparison: this book is cheaper than that one."],
          ["雨が降っているので、出かけません。", "Why aren't they going out?", ["They are busy", "It is raining", "They are tired", "It is too late"], 1, "ので gives a reason: because it is raining."],
          ["毎朝、コーヒーを飲みます。", "When do they drink coffee?", ["Every evening", "Every morning", "On weekends", "After lunch"], 1, "毎朝 (まいあさ) means every morning."],
          ["友達にプレゼントをあげました。", "What did the speaker do?", ["Received a gift", "Gave a gift to a friend", "Bought a friend", "Wrote a letter"], 1, "あげました means the speaker gave something to someone."],
          ["ここで写真を撮ってもいいですか。", "What is the speaker asking?", ["Where can I buy a camera?", "May I take a photo here?", "Can you send me a photo?", "Is this photo yours?"], 1, "てもいいですか asks permission: “May I…?”"],
          ["来週、日本へ行くつもりです。", "What is the speaker planning?", ["They went to Japan last week", "They plan to go to Japan next week", "They live in Japan", "They might not travel"], 1, "つもりです expresses an intention or plan."],
          ["あまり辛くないです。", "How spicy is it?", ["Very spicy", "Not very spicy", "Too salty", "Sweet"], 1, "あまり with a negative means “not very.”"],
          ["窓を開けてください。", "What should you do?", ["Close the window", "Open the window", "Clean the window", "Look out the window"], 1, "開けてください is a request to open something."]
        ],
        intermediate: [
          ["電車が遅れたおかげで、会議に間に合いませんでした。", "What happened?", ["The train was early and they made it", "The train delay meant they missed the meeting", "The meeting was postponed", "They missed the train after the meeting"], 1, "遅れたおかげで indicates the delay led to the outcome; the meeting was missed."],
          ["彼は忙しいと言いながら、毎晩ゲームをしている。", "What contrast is implied?", ["He is busy and never plays", "He says he is busy but plays games every night", "He stopped working to play", "He plays only when invited"], 1, "ながら highlights a contrast between what he says and what he does."],
          ["この問題は、専門家でさえ解けなかった。", "Who could not solve the problem?", ["Only beginners", "Even experts", "The teacher alone", "Nobody tried"], 1, "でさえ means “even”; not even experts could solve it."],
          ["早く予約しておけばよかった。", "What does the speaker regret?", ["Booking too early", "Not booking earlier", "Cancelling a booking", "Forgetting the address"], 1, "ておけばよかった expresses regret that one should have done something."],
          ["この地域では、春に桜が見られる。", "What can be seen in this area in spring?", ["Snow", "Cherry blossoms", "Fireworks", "Autumn leaves"], 1, "桜 (さくら) means cherry blossoms; 見られる means can be seen."],
          ["説明書を読んだ上で、操作してください。", "When should you operate it?", ["Before reading the instructions", "After reading the instructions", "While writing instructions", "Only with the author"], 1, "た上で means “after doing”; read the instructions first."],
          ["彼女は日本語が話せるだけでなく、書くこともできる。", "What can she do?", ["Speak Japanese but not write it", "Both speak and write Japanese", "Only read Japanese", "Teach several languages"], 1, "だけでなく…も means “not only…but also.”"],
          ["雨にもかかわらず、試合は続けられた。", "What happened despite the rain?", ["The match continued", "The match was cancelled", "The players went home", "It stopped raining"], 0, "にもかかわらず means “despite”; the match went on."],
          ["健康のために、毎日歩くようにしています。", "What habit is the speaker trying to keep?", ["Walking every day", "Eating less", "Sleeping late", "Taking medicine"], 0, "ようにしています describes a habit one makes an effort to maintain."],
          ["彼の話し方からすると、もう知っているようだ。", "What does the speaker infer?", ["He probably already knows", "He is learning to speak", "He has forgotten the story", "He will tell them later"], 0, "からすると signals an inference based on how he speaks."]
        ],
        advanced: [
          ["努力したからといって、必ず成功するとは限らない。", "Choose the best translation.", ["Effort always guarantees success.", "Just because you try does not mean you will necessarily succeed.", "Success is easier without effort.", "They succeeded because they tried."], 1, "からといって…とは限らない means “just because…does not necessarily mean…”"],
          ["彼が今ごろ到着しているはずがない。", "What does the speaker believe?", ["He must have arrived by now.", "There is no way he has arrived by now.", "He is arriving right now.", "He plans to arrive later."], 1, "はずがない expresses a strong belief that something cannot be true."],
          ["この提案は、実現可能性に乏しいと言わざるを得ない。", "What is the speaker's assessment?", ["The proposal is highly practical.", "They cannot help but say the proposal lacks feasibility.", "The proposal has already succeeded.", "They are unsure who proposed it."], 1, "と言わざるを得ない means “cannot help but say”; 実現可能性 is feasibility."],
          ["合意が得られ次第、計画を実行に移す。", "When will the plan be put into action?", ["As soon as agreement is obtained", "Before anyone agrees", "After the plan is cancelled", "Only if it becomes difficult"], 0, "次第 means “as soon as” in this construction."],
          ["彼女は経験が豊富なだけあって、対応が落ち着いている。", "Why is she handling it calmly?", ["She has considerable experience.", "She has never faced this before.", "She is waiting for someone else.", "The situation is already over."], 0, "だけあって indicates an expected result given her considerable experience."]
        ]
      },
      english: {
        beginner: [
          ["She ___ a student.", "Choose the correct word.", ["am", "is", "are", "be"], 1, "Use “is” with she, he, or it."],
          ["What is the opposite of “hot”?", "Choose the opposite.", ["Warm", "Cold", "Bright", "Dry"], 1, "The opposite of hot is cold."],
          ["They ___ football every Saturday.", "Choose the correct verb.", ["plays", "playing", "play", "played"], 2, "Use the base verb with they: “they play.”"],
          ["“Could you help me, please?”", "What is this sentence?", ["A polite request", "A command", "A greeting", "An apology"], 0, "Could you…? is a polite way to ask for help."],
          ["I have ___ apple.", "Choose the correct article.", ["a", "an", "the", "no"], 1, "Use “an” before a vowel sound: an apple."],
          ["We ___ to the park yesterday.", "Choose the correct verb.", ["go", "goes", "went", "going"], 2, "“Yesterday” signals the past tense: went."],
          ["What is the plural of “child”?", "Choose the correct form.", ["Childs", "Childes", "Children", "Child"], 2, "The irregular plural of child is children."],
          ["“I’m feeling under the weather.”", "What does this expression mean?", ["I feel unwell", "I am outside", "I feel excited", "It is raining"], 0, "“Under the weather” means feeling a little sick."],
          ["There ___ two books on the table.", "Choose the correct word.", ["is", "are", "was", "be"], 1, "Use “are” with a plural noun: two books."],
          ["What is a synonym for “happy”?", "Choose the closest meaning.", ["Angry", "Glad", "Tired", "Worried"], 1, "Glad has a similar meaning to happy."]
        ],
        elementary: [
          ["If it rains, we ___ at home.", "Complete the first conditional.", ["stay", "will stay", "stayed", "would stayed"], 1, "First conditional: if + present, will + base verb."],
          ["I’ve lived here ___ 2020.", "Choose the correct preposition.", ["for", "since", "during", "from"], 1, "Use “since” with the starting point in time."],
          ["The letter ___ yesterday.", "Choose the correct passive form.", ["sent", "was sent", "is sending", "has send"], 1, "Past passive uses was/were + past participle."],
          ["She’s interested ___ learning Italian.", "Choose the correct preposition.", ["on", "at", "in", "for"], 2, "The correct phrase is “interested in.”"],
          ["You ___ wear a seatbelt in a car.", "Choose the best modal verb.", ["should to", "must", "can to", "might to"], 1, "“Must” expresses a strong rule or obligation."],
          ["I’m looking forward to ___ you.", "Choose the correct form.", ["see", "seeing", "saw", "seen"], 1, "“Look forward to” is followed by a noun or -ing form."],
          ["He asked me where I ___.", "Choose the correct reported speech form.", ["live", "lived", "will live", "am live"], 1, "Reported speech usually shifts the tense back: live → lived."],
          ["This is the ___ film I’ve ever seen.", "Choose the superlative.", ["more exciting", "most exciting", "exciting", "excited"], 1, "Use “the most” with longer adjectives."],
          ["Although it was late, ___", "Choose the best completion.", ["but we kept working", "we kept working", "so we left", "because we slept"], 1, "Although already shows contrast; do not add “but.”"],
          ["Can you ___ me a favour?", "Choose the correct verb.", ["make", "do", "take", "give"], 1, "The natural phrase is “do someone a favour.”"]
        ],
        intermediate: [
          ["By the time we arrived, the film ___.", "Choose the correct tense.", ["already started", "has already started", "had already started", "was already start"], 2, "Past perfect describes what happened before another past event."],
          ["She denied ___ the confidential file.", "Choose the correct form.", ["to open", "opening", "open", "to opening"], 1, "“Deny” is followed by a gerund (-ing form)."],
          ["Hardly ___ the train when it began to move.", "Complete the inversion.", ["I had boarded", "had I boarded", "I boarded", "did I board"], 1, "“Hardly” at the start triggers inversion: had I boarded."],
          ["The proposal, ___ was submitted last week, needs revision.", "Choose the relative pronoun.", ["that", "which", "what", "who"], 1, "Use “which” for a non-defining relative clause about a thing."],
          ["If I ___ about the delay, I would have left later.", "Choose the third conditional form.", ["knew", "had known", "would know", "have known"], 1, "Third conditional: if + past perfect, would have + participle."],
          ["His explanation was so ___ that nobody understood it.", "Choose the best word.", ["clear", "ambiguous", "straightforward", "obvious"], 1, "Ambiguous means open to multiple interpretations or unclear."],
          ["Not only ___ the deadline, but she also exceeded expectations.", "Complete the inversion.", ["she met", "did she meet", "she did met", "met she"], 1, "“Not only” at the start calls for auxiliary-subject inversion."],
          ["I wish I ___ more time to finish the report.", "Choose the correct form.", ["have", "will have", "had", "would have"], 2, "“I wish” + past simple expresses a present unreal situation."],
          ["The new policy is aimed ___ reducing waste.", "Choose the correct preposition.", ["to", "at", "for", "with"], 1, "The phrase is “aimed at” + noun or gerund."],
          ["She spoke quietly lest anyone ___ her.", "Choose the correct form.", ["hears", "heard", "should hear", "will hear"], 2, "“Lest” is often followed by should + base verb."]
        ],
        advanced: [
          ["No sooner ___ the announcement than the audience began to applaud.", "Complete the inversion.", ["the speaker finished", "had the speaker finished", "the speaker had finish", "did the speaker finished"], 1, "“No sooner” at the beginning takes inversion: had the speaker finished."],
          ["Had I known about the road closure, I ___ a different route.", "Complete the third conditional.", ["will take", "would take", "would have taken", "had taken"], 2, "Had I known is an inverted past-perfect condition; the result uses would have + participle."],
          ["The evidence is compelling, ___ it does not prove intent.", "Choose the best connector.", ["albeit", "therefore", "whereas", "otherwise"], 0, "Albeit means “although” and introduces a qualifying contrast."],
          ["The new measures are intended to ___ the impact of the disruption.", "Choose the closest meaning to reduce.", ["mitigate", "exacerbate", "speculate", "stipulate"], 0, "Mitigate means to make something less severe."],
          ["Her conclusion was persuasive, not least because it was supported by robust data.", "What does “not least because” emphasize?", ["One important reason for the conclusion's persuasiveness", "The data was unreliable", "The conclusion was rejected", "There was only one piece of data"], 0, "“Not least because” highlights an especially important supporting reason."]
        ]
      },
      programming: {
        beginner: [
          ["Which value is a Boolean?", "In programming, choose the Boolean value.", ["\"true\"", "true", "1.0", "\"yes\""], 1, "true without quotes is a Boolean; quoted values are strings."],
          ["What does a variable do?", "Choose the best answer.", ["Stores a value", "Deletes a program", "Draws an image", "Connects to Wi-Fi"], 0, "A variable is a named place to store a value."],
          ["Which symbol commonly starts a single-line comment in JavaScript?", "Choose the correct syntax.", ["//", "<!--", "**", "##"], 0, "// begins a single-line JavaScript comment."],
          ["What does an if statement do?", "Choose the best answer.", ["Repeats forever", "Runs code when a condition is true", "Creates a picture", "Stores a file"], 1, "An if statement runs a block when its condition is met."],
          ["Which is an array?", "Choose the valid example.", ["[1, 2, 3]", "{1, 2, 3}", "(1; 2; 3)", "\"1, 2, 3\""], 0, "Square brackets commonly create an array in JavaScript."],
          ["What does 3 + 2 evaluate to?", "Choose the result.", ["32", "5", "6", "undefined"], 1, "Addition evaluates to 5."],
          ["Which keyword declares a changeable variable in JavaScript?", "Choose the correct keyword.", ["let", "when", "print", "className"], 0, "Use let for a variable whose value may change."],
          ["What is a function?", "Choose the best description.", ["Reusable block of code", "A kind of number", "A computer screen", "A file extension"], 0, "A function is reusable code that can perform a task."],
          ["What does === check in JavaScript?", "Choose the best answer.", ["Strict equality", "Assignment", "Addition", "A comment"], 0, "=== checks equality without converting types."],
          ["Which HTML tag creates a paragraph?", "Choose the correct tag.", ["<p>", "<img>", "<divided>", "<para>"], 0, "The <p> element represents a paragraph."]
        ],
        intermediate: [
          ["What does Array.map() return?", "Choose the best answer.", ["A new transformed array", "The first item only", "A number of items", "The original array, always mutated"], 0, "map returns a new array containing each callback result."],
          ["What does “const” prevent in JavaScript?", "Choose the most accurate answer.", ["Reassigning the binding", "Changing object properties", "Reading the variable", "Using the value in a function"], 0, "const prevents reassignment of the binding, not mutation of an object."],
          ["What does async/await help manage?", "Choose the best answer.", ["Asynchronous operations", "CSS layout", "Variable names", "HTML forms"], 0, "async/await makes promise-based asynchronous code easier to read."],
          ["What is the result of typeof [] in JavaScript?", "Choose the result.", ["\"array\"", "\"object\"", "\"list\"", "\"undefined\""], 1, "In JavaScript, arrays are objects, so typeof [] is \"object\"."],
          ["Why use a try/catch block?", "Choose the best answer.", ["Handle errors", "Repeat a loop", "Sort an array", "Declare a constant"], 0, "try/catch lets code respond to errors instead of failing silently."],
          ["Which method adds an item to the end of an array?", "Choose the method.", ["push()", "shift()", "slice()", "join()"], 0, "push() appends one or more items to an array."],
          ["What does a Promise represent?", "Choose the best answer.", ["A future result of an async operation", "A CSS animation", "A loop condition", "A database table"], 0, "A Promise represents an eventual success value or failure reason."],
          ["Which is a useful key for a React list item?", "Choose the best answer.", ["A stable unique ID", "A random number each render", "The item's color", "The current time"], 0, "A stable unique key helps React track items between renders."],
          ["What does the spread syntax [...items] create?", "Choose the best answer.", ["A shallow copy of the array", "A deep copy of every object", "A sorted array", "A string"], 0, "Array spread creates a shallow copy of the array."],
          ["What is a closure?", "Choose the best answer.", ["A function retaining access to its lexical scope", "A closed browser tab", "A loop with no condition", "A private file"], 0, "A closure keeps access to surrounding variables after the outer function returns."]
        ],
        advanced: [
          ["What is a common risk of mutating shared state?", "Choose the best answer.", ["Hidden, order-dependent bugs", "Faster type checking", "Guaranteed immutability", "Smaller call stacks"], 0, "Shared mutation can make behavior depend on execution order and make bugs harder to trace."],
          ["What does Big O describe?", "Choose the best answer.", ["How resource use scales with input size", "A language's syntax", "A compiler's version", "A database's schema"], 0, "Big O describes how an algorithm's resource needs grow as input size increases."],
          ["Why can an unbounded Promise.all over huge input be problematic?", "Choose the best answer.", ["It can overwhelm resources or a service", "It guarantees ordered completion", "It disables promises", "It makes all work synchronous"], 0, "Unbounded concurrency can exhaust memory, connections, or rate limits; use a concurrency limit."],
          ["What is referential transparency?", "Choose the best answer.", ["An expression can be replaced by its value without changing behavior", "A function always changes global state", "A variable points to a file", "A class references itself"], 0, "A referentially transparent expression can be substituted by its value with no effect."],
          ["What is the main purpose of an AbortController in browser JavaScript?", "Choose the best answer.", ["Cancel supported async operations", "Retry every request", "Encrypt a response", "Cache all fetch calls"], 0, "AbortController can signal cancellation to APIs such as fetch."],
          ["Why avoid using JSON.stringify for arbitrary deep cloning?", "Choose the best answer.", ["It loses or mishandles some value types and references", "It cannot copy strings", "It always sorts keys", "It works only on arrays"], 0, "JSON serialization drops or transforms values such as undefined, functions, Dates, and cyclic references."],
          ["What is a race condition?", "Choose the best answer.", ["A result depends on unpredictable operation timing", "A loop runs exactly twice", "Two variables share a name", "A function returns too early"], 0, "A race occurs when timing or ordering of concurrent operations affects the outcome."],
          ["In TypeScript, what does a discriminated union use?", "Choose the best answer.", ["A shared literal property to narrow variants", "Only optional properties", "A runtime class for every type", "An index signature"], 0, "A shared discriminant property lets TypeScript narrow a union by its literal value."],
          ["Why should a cache key include all inputs that affect the result?", "Choose the best answer.", ["To prevent returning a result for different inputs", "To make the cache expire immediately", "To avoid storing values", "To sort the input"], 0, "If a meaningful input is omitted, different requests can collide and get an incorrect cached result."],
          ["What is the benefit of dependency injection?", "Choose the best answer.", ["Separating a component from how its dependencies are created", "Making every function global", "Avoiding all interfaces", "Forcing synchronous execution"], 0, "Dependency injection improves separation and makes dependencies easier to replace or test."]
        ]
      }
    };
    const codingBanks = {
      Python: {
        beginner: [
          ["Which function displays text in Python?", "Choose the correct function.", ["echo()", "print()", "show()", "write()"], 1, "print() writes text or values to the output."],
          ["Which value is a Boolean in Python?", "Choose the Boolean value.", ["\"False\"", "False", "\"0\"", "None of these"], 1, "False without quotes is a Boolean value."],
          ["Which brackets create a list?", "Choose the correct syntax.", ["(1, 2)", "[1, 2]", "{1: 2}", "<1, 2>"], 1, "Square brackets create a Python list."],
          ["What does len(\"hello\") return?", "Choose the result.", ["4", "5", "\"hello\"", "None"], 1, "The string hello contains five characters."],
          ["Which keyword starts a function definition?", "Choose the correct keyword.", ["func", "function", "def", "make"], 2, "Python function definitions start with def."]
        ],
        intermediate: [
          ["What does dict.get(\"x\", 0) return if \"x\" is missing?", "Choose the result.", ["An error", "0", "None", "\"x\""], 1, "get() returns the supplied default when the key is absent."],
          ["What does enumerate(items) provide?", "Choose the best answer.", ["Each item with its index", "Only the last item", "A sorted copy", "The number of unique items"], 0, "enumerate yields index-item pairs while iterating."],
          ["Which syntax handles an exception?", "Choose the correct keyword.", ["catch", "except", "rescue", "error"], 1, "Python uses try and except to handle exceptions."],
          ["What does [n * 2 for n in values] create?", "Choose the best answer.", ["A new list of doubled values", "A dictionary", "A generator function", "The original list, changed"], 0, "This list comprehension creates a new list with each value doubled."],
          ["Which type is immutable?", "Choose the immutable type.", ["list", "dict", "set", "tuple"], 3, "A tuple cannot be changed after it is created."]
        ],
        advanced: [
          ["What does a generator yield?", "Choose the best answer.", ["Values lazily, as requested", "All values at import time", "Only dictionary keys", "A compiled module"], 0, "Generators produce values lazily, which can save memory."],
          ["Why avoid a mutable list as a default argument?", "Choose the best answer.", ["The same list is reused across calls", "Lists cannot be function arguments", "It disables type hints", "It makes the function asynchronous"], 0, "Default values are evaluated once, so a mutable list can persist between calls."],
          ["What does a context manager help manage?", "Choose the best answer.", ["Setup and cleanup of a resource", "Only loop conditions", "Python package versions", "Variable naming"], 0, "A with statement uses a context manager to reliably manage setup and cleanup."],
          ["What is the purpose of __enter__ and __exit__?", "Choose the best answer.", ["Implement context manager behavior", "Declare a class variable", "Compare two numbers", "Create a generator"], 0, "These methods define what happens when entering and leaving a with block."],
          ["What does functools.lru_cache do?", "Choose the best answer.", ["Caches recent function results", "Runs a function in parallel", "Checks a function's types", "Retries failed imports"], 0, "lru_cache memoizes recent calls so repeated inputs can reuse results."]
        ]
      },
      "HTML & CSS": {
        beginner: [
          ["Which HTML element creates a paragraph?", "Choose the correct element.", ["<p>", "<img>", "<title>", "<br>"], 0, "The <p> element represents a paragraph."],
          ["Which attribute provides text for an image if it cannot be seen?", "Choose the correct attribute.", ["href", "alt", "srcset", "target"], 1, "alt text describes an image for screen readers and when the image is unavailable."],
          ["Which CSS property changes text color?", "Choose the correct property.", ["font-style", "background", "color", "text-size"], 2, "The color property sets the foreground text color."],
          ["Which selector targets an element with class=\"card\"?", "Choose the correct selector.", ["#card", ".card", "card()", "*card"], 1, "A dot selects a class in CSS."],
          ["Which element creates a link?", "Choose the correct element.", ["<a>", "<linkto>", "<href>", "<url>"], 0, "The <a> element creates a hyperlink, usually with an href attribute."]
        ],
        intermediate: [
          ["Which selector has the highest specificity?", "Choose the most specific selector.", [".menu", "nav", "#main", "*"], 2, "An ID selector is more specific than a class, element, or universal selector."],
          ["What does box-sizing: border-box do?", "Choose the best answer.", ["Includes padding and border in the set width", "Removes every border", "Adds a shadow to the box", "Makes the box position fixed"], 0, "With border-box, an element's declared width includes padding and border."],
          ["Which element is best for the main site navigation?", "Choose the semantic element.", ["<span>", "<nav>", "<b>", "<aside>"], 1, "<nav> identifies a section of major navigation links."],
          ["What is a CSS media query used for?", "Choose the best answer.", ["Applying styles based on device or viewport conditions", "Loading an audio file", "Declaring a custom font only", "Adding content to a form"], 0, "Media queries adapt styles to viewport size and other device conditions."],
          ["Which layout makes items flow along a flexible row or column?", "Choose the CSS value.", ["display: block", "display: flex", "position: static", "float: none"], 1, "Flexbox lays items out along a flexible one-dimensional row or column."]
        ],
        advanced: [
          ["What does minmax(0, 1fr) do in CSS Grid?", "Choose the best answer.", ["Sets a track with a zero minimum and flexible maximum", "Creates two fixed columns", "Sets a minimum font size", "Centers the grid container"], 0, "minmax defines a track range; 1fr lets it take a share of available space."],
          ["What does var(--space) read?", "Choose the best answer.", ["A CSS custom property", "A JavaScript variable", "An HTML attribute", "A media feature"], 0, "var() inserts the value of a CSS custom property."],
          ["What commonly creates a new stacking context?", "Choose the best answer.", ["An element with opacity less than 1", "Any paragraph element", "A margin declaration", "A text transform"], 0, "Opacity below 1 is one of several properties that create a stacking context."],
          ["Why prefer logical properties like margin-inline?", "Choose the best answer.", ["They adapt to writing direction", "They always use fewer pixels", "They disable the cascade", "They replace semantic HTML"], 0, "Logical properties follow writing direction, helping layouts support RTL and vertical text."],
          ["What is the purpose of :focus-visible?", "Choose the best answer.", ["Show a focus indicator when keyboard focus should be visible", "Hide all focused elements", "Select invalid form values", "Apply styles only on touch screens"], 0, ":focus-visible helps provide visible keyboard focus without forcing the same treatment for every pointer interaction."]
        ]
      },
      Java: {
        beginner: [
          ["What runs Java bytecode?", "Choose the best answer.", ["The JVM", "A browser stylesheet", "The Java compiler only", "A database"], 0, "The Java Virtual Machine (JVM) executes Java bytecode."],
          ["Which is the standard Java program entry point?", "Choose the correct signature.", ["public static void main(String[] args)", "main() public static", "void start(String args)", "public int run()"], 0, "The JVM looks for the public static main method with a String array parameter."],
          ["Which type stores whole numbers?", "Choose the primitive type.", ["int", "boolean", "char[]", "String"], 0, "int is a primitive type for whole numbers."],
          ["How do you compare String values by content?", "Choose the usual method.", ["a == b", "a.equals(b)", "a := b", "a.compare"], 1, "equals compares String content; == compares object references."],
          ["Which keyword creates a new object?", "Choose the correct keyword.", ["new", "make", "create", "alloc"], 0, "The new keyword creates an object instance."]
        ],
        intermediate: [
          ["What is a Java interface mainly used to define?", "Choose the best answer.", ["A contract of methods and constants", "A database connection", "A loop condition", "A package manager"], 0, "An interface defines a contract that implementing classes agree to provide."],
          ["What does ArrayList provide?", "Choose the best answer.", ["A resizable list", "A fixed-size primitive", "A network socket", "A key-value-only store"], 0, "ArrayList is a resizable implementation of the List interface."],
          ["What does a HashMap store?", "Choose the best answer.", ["Key-value pairs", "Only sorted values", "A sequence of methods", "A set of duplicate keys"], 0, "HashMap maps keys to values."],
          ["What does stream().map(...) do?", "Choose the best answer.", ["Transforms each stream element", "Deletes every element", "Sorts by default", "Opens a file"], 0, "map applies a transformation to each element in a stream."],
          ["What does a catch block handle?", "Choose the best answer.", ["A matching exception", "A class constructor", "A package import", "A method overload"], 0, "A catch block handles an exception thrown from its associated try block."]
        ],
        advanced: [
          ["What does volatile guarantee for a Java field?", "Choose the best answer.", ["Visibility of writes between threads", "Atomicity for every compound operation", "Automatic locking of a whole class", "Persistence after restart"], 0, "volatile provides visibility guarantees, but does not make compound operations atomic."],
          ["Why should equals and hashCode be consistent?", "Choose the best answer.", ["Hash collections rely on matching hash codes for equal objects", "The compiler requires every class to override them", "They control thread scheduling", "They serialize objects to JSON"], 0, "Equal objects must have equal hash codes for hash-based collections to work correctly."],
          ["What does try-with-resources do?", "Choose the best answer.", ["Closes AutoCloseable resources automatically", "Retries a failed operation", "Creates a thread pool", "Catches every exception"], 0, "Resources declared in try-with-resources are closed automatically."],
          ["What is a checked exception?", "Choose the best answer.", ["An exception the compiler requires callers to handle or declare", "An exception caught only at runtime", "A warning from a linter", "A failed assertion"], 0, "Checked exceptions are enforced by the compiler through catch or throws declarations."],
          ["What is the main purpose of a Java record?", "Choose the best answer.", ["A concise data carrier with generated members", "A mutable global variable", "A thread-safe collection", "A database migration"], 0, "Records provide a concise way to model transparent data carriers."]
        ]
      },
      "Spring Boot": {
        beginner: [
          ["Which annotation is commonly used on a Spring REST controller?", "Choose the annotation.", ["@RestController", "@RestPage", "@WebRoute", "@SpringView"], 0, "@RestController marks a class whose methods return response data."],
          ["What does @GetMapping handle?", "Choose the best answer.", ["HTTP GET requests", "Database migrations", "Scheduled jobs only", "CSS assets"], 0, "@GetMapping maps a handler method to HTTP GET requests."],
          ["Which annotation marks a typical Spring Boot application class?", "Choose the annotation.", ["@SpringBootApplication", "@BootMain", "@EnableJava", "@RunService"], 0, "@SpringBootApplication combines common configuration, component scanning, and auto-configuration."],
          ["Where can simple Spring Boot settings be configured?", "Choose the file.", ["application.properties", "pom.lock", "routes.html", "manifest.css"], 0, "application.properties (or application.yml) is a standard place for app settings."],
          ["What is a Spring Boot starter?", "Choose the best answer.", ["A convenient dependency bundle", "A Java entry-point method", "A database row", "A test report"], 0, "Starters group commonly used dependencies for a particular feature."]
        ],
        intermediate: [
          ["What does @PathVariable bind?", "Choose the best answer.", ["A value from the URL path", "A request body only", "A config file", "A response header"], 0, "@PathVariable binds a method parameter to a variable in the route path."],
          ["What does @RequestBody commonly bind?", "Choose the best answer.", ["The HTTP request body to an object", "The request URL to a database", "A cookie to a class", "A log line to a response"], 0, "@RequestBody deserializes request content into a method parameter."],
          ["Why use constructor injection?", "Choose the best answer.", ["It makes required dependencies explicit and testable", "It disables bean creation", "It removes all interfaces", "It makes every field static"], 0, "Constructor injection makes dependencies explicit and supports straightforward testing."],
          ["What is @Service commonly used to mark?", "Choose the best answer.", ["A service-layer component", "A REST status code", "An HTML template", "A database column"], 0, "@Service identifies a component that holds application or business logic."],
          ["What does @Valid commonly trigger for a request object?", "Choose the best answer.", ["Bean validation constraints", "SQL query generation", "Authentication by itself", "Automatic retries"], 0, "@Valid asks Spring to validate the object using its declared constraints."]
        ],
        advanced: [
          ["When does Spring's @Transactional usually roll back by default?", "Choose the best answer.", ["On unchecked runtime exceptions and errors", "On every log message", "Only when the server restarts", "On all checked exceptions automatically"], 0, "By default, Spring rolls back for unchecked exceptions and errors; checked exceptions need configuration."],
          ["What does Spring Boot auto-configuration do?", "Choose the best answer.", ["Configures beans based on classpath and application settings", "Rewrites all application code", "Creates production data automatically", "Replaces dependency injection"], 0, "Auto-configuration applies conditional defaults based on available dependencies and configuration."],
          ["Why use a DTO at an API boundary?", "Choose the best answer.", ["To control the external data shape independently of persistence entities", "To disable JSON", "To store passwords in logs", "To avoid request validation"], 0, "DTOs decouple the API contract from internal persistence models."],
          ["What does Spring Boot Actuator provide?", "Choose the best answer.", ["Operational endpoints such as health and metrics", "A frontend component library", "A SQL query language", "An alternative JVM"], 0, "Actuator adds operational endpoints, including health and metrics when configured."],
          ["How can a Spring profile select environment-specific configuration?", "Choose the best answer.", ["Activate a profile such as prod", "Rename every Java class", "Use a different HTTP method", "Add a CSS selector"], 0, "Profiles let an application load environment-specific beans and configuration."]
        ]
      },
      React: {
        beginner: [
          ["What is a React component?", "Choose the best answer.", ["A reusable piece of UI", "A database table", "A CSS property", "A network protocol"], 0, "Components are reusable building blocks for user interfaces."],
          ["What are props used for?", "Choose the best answer.", ["Passing data into a component", "Changing browser history only", "Storing server files", "Creating CSS selectors"], 0, "Props pass information from a parent component to a child."],
          ["Which hook adds local state to a function component?", "Choose the hook.", ["useState", "useRoute", "useClass", "useMarkup"], 0, "useState provides a state value and a setter in function components."],
          ["What does JSX let you write?", "Choose the best answer.", ["UI markup in JavaScript expressions", "SQL inside CSS", "Java classes in HTML", "HTTP headers in JSON"], 0, "JSX is syntax for describing UI alongside JavaScript."],
          ["Why add a key when rendering a list?", "Choose the best answer.", ["To help React identify items between renders", "To encrypt each item", "To style the list automatically", "To sort the list"], 0, "Keys help React track which list items changed, moved, or were removed."]
        ],
        intermediate: [
          ["When is useEffect commonly used?", "Choose the best answer.", ["To synchronize with an external system", "To declare a CSS class", "To replace every event handler", "To create a route automatically"], 0, "Effects are for synchronizing a component with systems outside React."],
          ["What is a controlled input?", "Choose the best answer.", ["An input whose value is driven by React state", "An input with no label", "A disabled form element", "An input styled with CSS"], 0, "A controlled input gets its value from state and updates through an event handler."],
          ["What does lifting state up mean?", "Choose the best answer.", ["Moving shared state to a common parent", "Moving CSS into a child", "Replacing props with globals", "Fetching data in every component"], 0, "A common parent can own state needed by multiple child components."],
          ["Why should list keys be stable?", "Choose the best answer.", ["So React can preserve the correct item identity", "To ensure items render alphabetically", "To prevent all rerenders", "To make keys visible on screen"], 0, "Stable keys help React match items across updates."],
          ["What does a custom hook usually do?", "Choose the best answer.", ["Reuses stateful logic between components", "Renders a DOM element by itself", "Replaces the React renderer", "Creates a CSS module"], 0, "Custom hooks let components share reusable stateful logic."]
        ],
        advanced: [
          ["When should useMemo usually be added?", "Choose the best answer.", ["When measuring shows a costly calculation needs memoization", "For every variable in every component", "To replace state setters", "Whenever a component renders"], 0, "Memoization has a cost; use it when it addresses a measured performance need."],
          ["What does changing a component's key do?", "Choose the best answer.", ["Resets its identity and local state", "Only changes its CSS", "Prevents it from mounting", "Converts props into state"], 0, "A different key tells React this is a different component instance."],
          ["What should an effect cleanup function do?", "Choose the best answer.", ["Release subscriptions or resources set up by the effect", "Update every state variable", "Render a fallback route", "Clear the component's props"], 0, "Cleanup prevents stale subscriptions, listeners, and other external resources from lingering."],
          ["What do React error boundaries catch?", "Choose the best answer.", ["Errors during descendant rendering and lifecycle work", "Every network error automatically", "Errors in event handlers", "Syntax errors before the app loads"], 0, "Error boundaries catch rendering-related errors in descendant components, not event-handler errors."],
          ["What is a benefit of component composition?", "Choose the best answer.", ["Building flexible UI by combining smaller components", "Avoiding all props", "Making every component global", "Replacing accessibility semantics"], 0, "Composition lets components be assembled flexibly instead of relying on rigid inheritance."]
        ]
      },
      "REST APIs": {
        beginner: [
          ["Which HTTP method is commonly used to retrieve a resource?", "Choose the method.", ["GET", "POST", "PATCH", "CONNECT"], 0, "GET requests a representation of a resource."],
          ["What does HTTP 404 mean?", "Choose the status meaning.", ["Not Found", "Created", "No Content", "Unauthorized"], 0, "404 indicates that the requested resource was not found."],
          ["What format is commonly used for API request and response data?", "Choose the format.", ["JSON", "MP3", "CSS", "PNG"], 0, "JSON is a widely used text format for API data."],
          ["Which method is commonly used to create a resource?", "Choose the method.", ["POST", "GET", "HEAD", "OPTIONS"], 0, "POST commonly submits data that creates a resource."],
          ["What does an API endpoint identify?", "Choose the best answer.", ["A resource or operation address", "A programming language level", "A browser theme", "A database password"], 0, "An endpoint is a URL where a resource or API operation can be accessed."]
        ],
        intermediate: [
          ["What is the usual distinction between PUT and PATCH?", "Choose the best answer.", ["PUT replaces a representation; PATCH applies partial changes", "PUT reads; PATCH deletes", "They are both only for authentication", "PATCH always creates a server"], 0, "PUT generally replaces a resource representation; PATCH applies partial modifications."],
          ["Which status commonly signals successful resource creation?", "Choose the status.", ["201 Created", "204 No Content", "301 Moved", "304 Not Modified"], 0, "201 Created indicates that a resource was created successfully."],
          ["What does idempotent mean for an HTTP operation?", "Choose the best answer.", ["Repeating it has the same intended effect as doing it once", "It always returns a different response", "It cannot fail", "It must use JSON"], 0, "An idempotent operation has the same intended server effect when repeated."],
          ["What are query parameters often used for?", "Choose the best answer.", ["Filtering, sorting, or paging a collection", "Defining a Java class", "Encrypting the URL", "Replacing the HTTP method"], 0, "Query parameters commonly refine a collection request."],
          ["Which response header describes the returned media type?", "Choose the header.", ["Content-Type", "Retry-After", "Location", "Cache-Control"], 0, "Content-Type tells the client the format of the response body."]
        ],
        advanced: [
          ["What is the difference between HTTP 401 and 403?", "Choose the best answer.", ["401 means unauthenticated; 403 means not permitted", "401 means missing resource; 403 means created", "They always mean the same thing", "401 is only for servers"], 0, "401 relates to authentication; 403 indicates the request is understood but not authorized."],
          ["What is a benefit of cursor-based pagination?", "Choose the best answer.", ["More stable navigation through changing large collections", "It removes the need for sorting", "It guarantees every record is public", "It makes responses synchronous"], 0, "A stable cursor can avoid some page-shift issues when a collection changes."],
          ["What can an ETag support?", "Choose the best answer.", ["Conditional requests and cache validation", "Password hashing", "Database migrations", "Request routing"], 0, "ETags let clients validate a cached representation with conditional requests."],
          ["Why use an idempotency key for some POST requests?", "Choose the best answer.", ["To avoid duplicate effects when a client retries", "To encrypt the request body", "To change a POST into a GET", "To remove authentication"], 0, "A server can recognize retries with the same key and avoid duplicating an operation."],
          ["What does HTTP 429 commonly indicate?", "Choose the status meaning.", ["Too Many Requests", "Bad Gateway", "Accepted", "Gone"], 0, "429 indicates rate limiting; a response may include Retry-After guidance."]
        ]
      },
      C: {
        beginner: [
          ["Which header provides printf for a C program?", "Choose the header.", ["<stdio.h>", "<string.h>", "<stdlib.h>", "<math.h>"], 0, "<stdio.h> declares standard input/output functions such as printf."],
          ["Which function commonly prints text in C?", "Choose the function.", ["printf()", "print()", "echo()", "writeText()"], 0, "printf writes formatted output to stdout."],
          ["Which type stores a whole number?", "Choose the C type.", ["int", "char*", "void", "float"], 0, "int is a standard integer type in C."],
          ["Which keyword starts a conditional branch?", "Choose the keyword.", ["if", "when", "caseof", "check"], 0, "if runs a block when its condition evaluates as true."],
          ["What is the first index of a C array?", "Choose the index.", ["0", "1", "-1", "It depends on the array length"], 0, "C arrays use zero-based indexing."]
        ],
        intermediate: [
          ["What does a pointer store?", "Choose the best answer.", ["A memory address", "A formatted string only", "A loop condition", "A file extension"], 0, "A pointer stores the address of an object or function."],
          ["What does &value produce in C?", "Choose the best answer.", ["The address of value", "The value's size", "A reference-counted copy", "A formatted output"], 0, "The address-of operator & produces the address of its operand."],
          ["Which function releases memory allocated by malloc?", "Choose the function.", ["free()", "delete()", "release()", "clear()"], 0, "Memory allocated with malloc should be released with free."],
          ["What does a function prototype provide?", "Choose the best answer.", ["A function declaration before its definition is used", "A runtime stack trace", "A compiled executable", "A dynamic array"], 0, "A prototype declares a function's name, return type, and parameters."],
          ["What can const int *p prevent?", "Choose the best answer.", ["Changing the pointed-to int through p", "Changing p to point elsewhere", "Reading the pointed-to int", "Creating p"], 0, "const int * prevents modification of the int through p; the pointer itself may still change."]
        ],
        advanced: [
          ["What is undefined behavior in C?", "Choose the best answer.", ["Behavior the language standard does not define", "A compiler warning with fixed behavior", "A guaranteed program exit", "A missing header file"], 0, "The C standard places no requirements on what happens after undefined behavior."],
          ["Does volatile make a shared increment operation thread-safe?", "Choose the best answer.", ["No; volatile does not provide atomicity or synchronization", "Yes, every operation becomes atomic", "Only when the value is an int", "Yes, but only in debug builds"], 0, "volatile is not a substitute for C atomics or thread synchronization."],
          ["Why store realloc's result in a temporary pointer?", "Choose the best answer.", ["To keep the original allocation if resizing fails", "To force the memory onto the stack", "To avoid including stdlib.h", "To make the block immutable"], 0, "If realloc fails it returns NULL and leaves the original block allocated."],
          ["What is a buffer overflow?", "Choose the best answer.", ["Writing beyond the bounds of a buffer", "Reading a file in chunks", "Allocating a zero-length array", "Using a pointer as a function argument"], 0, "A buffer overflow occurs when code accesses memory outside the buffer's bounds."],
          ["What does restrict communicate to a C compiler?", "Choose the best answer.", ["A pointer-based access promise that can enable optimization", "That a pointer is always NULL", "That a variable is constant", "That a function cannot return"], 0, "restrict lets code promise that an object is accessed through that restricted pointer for its scope."]
        ]
      },
      "C++": {
        beginner: [
          ["Which stream is commonly used for console output?", "Choose the C++ stream.", ["std::cout", "std::cin", "std::cerrin", "std::write"], 0, "std::cout is the standard output stream."],
          ["Which standard container is a resizable sequence?", "Choose the container.", ["std::vector", "std::pair", "std::array only", "std::ratio"], 0, "std::vector is a dynamically resizable sequence container."],
          ["What is a constructor used for?", "Choose the best answer.", ["Initializing a new object", "Destroying every object", "Importing a header", "Starting a thread"], 0, "A constructor initializes an object when it is created."],
          ["Which type represents text in the standard library?", "Choose the type.", ["std::string", "std::text", "std::char", "std::words"], 0, "std::string is the standard library string type."],
          ["What does a namespace help organize?", "Choose the best answer.", ["Names and avoid naming conflicts", "Heap memory", "Loop iterations", "Compiler warnings"], 0, "Namespaces group names and help prevent naming collisions."]
        ],
        intermediate: [
          ["What is RAII?", "Choose the best answer.", ["Tying resource lifetime to object lifetime", "A runtime type checker", "A loop optimization", "A UI framework"], 0, "RAII uses object construction and destruction to manage resources safely."],
          ["What does std::unique_ptr express?", "Choose the best answer.", ["Exclusive ownership of a dynamically managed object", "Shared ownership by default", "A non-owning reference", "A fixed-size array"], 0, "unique_ptr provides single ownership and releases its resource automatically."],
          ["What does a C++ reference normally represent?", "Choose the best answer.", ["An alias for an existing object", "An owning smart pointer", "A separate copy by definition", "A preprocessor macro"], 0, "A reference is another name for an existing object."],
          ["What does the override specifier help verify?", "Choose the best answer.", ["That a virtual function overrides a base-class function", "That a value is constant", "That a method is static", "That a template is specialized"], 0, "override asks the compiler to check that the virtual function really overrides a base member."],
          ["What is a function template useful for?", "Choose the best answer.", ["Writing a function that works with multiple types", "Creating a thread automatically", "Replacing constructors", "Managing files only"], 0, "Templates allow type-generic functions and classes."]
        ],
        advanced: [
          ["What does std::move do by itself?", "Choose the best answer.", ["It casts an expression to an rvalue-reference category", "It physically moves every object immediately", "It copies an object deeply", "It deletes the source object"], 0, "std::move enables move-aware overloads by casting; the actual move occurs in the selected operation."],
          ["Why should a polymorphic base class often have a virtual destructor?", "Choose the best answer.", ["So deleting a derived object through a base pointer destroys it correctly", "To prevent all inheritance", "To make the class abstract automatically", "To enable operator overloading"], 0, "A virtual destructor ensures derived destruction runs when deleting through a base pointer."],
          ["What is std::lock_guard commonly used for?", "Choose the best answer.", ["Locking a mutex for a scope with automatic unlock", "Allocating a vector", "Converting a string", "Starting an async task"], 0, "lock_guard follows RAII to release a mutex when the guard leaves scope."],
          ["What does the Rule of Zero recommend?", "Choose the best answer.", ["Prefer member types that manage resources so custom special members are unnecessary", "Always write five special members", "Avoid standard containers", "Use raw new and delete in every class"], 0, "The Rule of Zero favors composing resource-managing types instead of writing manual ownership code."],
          ["What can a moved-from standard-library object generally be assumed to be?", "Choose the best answer.", ["Valid but in an unspecified state", "Destroyed and unusable", "An exact copy of its old value", "Always empty for every type"], 0, "Moved-from standard-library objects remain valid, but their values are generally unspecified."]
        ]
      },
      "C#": {
        beginner: [
          ["Which statement writes text to the console in C#?", "Choose the statement.", ["Console.WriteLine()", "print()", "printf()", "System.Output()"], 0, "Console.WriteLine writes a line of text to standard output."],
          ["Which keyword declares a class in C#?", "Choose the keyword.", ["class", "structural", "object", "define"], 0, "The class keyword declares a reference type."],
          ["Which type represents text?", "Choose the C# type.", ["string", "text", "char*", "str"], 0, "string is the built-in alias for System.String."],
          ["What is a property commonly used for?", "Choose the best answer.", ["Exposing data through accessors", "Creating a namespace", "Starting the runtime", "Declaring a package"], 0, "Properties provide access to values through get and set accessors."],
          ["Which platform runtime commonly executes C# applications?", "Choose the runtime.", [".NET CLR", "JVM", "CPython", "Node runtime"], 0, "The .NET Common Language Runtime executes managed .NET code."]
        ],
        intermediate: [
          ["What does async Task represent?", "Choose the best answer.", ["An asynchronous operation that may complete without a result", "A background thread guaranteed for every call", "A database transaction", "A UI component"], 0, "Task represents an asynchronous operation; Task<T> can also provide a result."],
          ["What is LINQ used for?", "Choose the best answer.", ["Querying and transforming data sequences", "Drawing UI controls only", "Compiling assemblies", "Managing memory manually"], 0, "LINQ provides query operators for filtering, projecting, and combining data."],
          ["What does a nullable reference type annotation help with?", "Choose the best answer.", ["Expressing and checking whether a reference may be null", "Making an object immutable", "Encrypting a reference", "Allocating memory on the stack"], 0, "Nullable reference types let the compiler analyze possible null values."],
          ["What does an interface define?", "Choose the best answer.", ["A contract that implementing types provide", "A running application instance", "A database connection string", "A package feed"], 0, "An interface specifies members that implementing types must provide."],
          ["What does a using statement help manage?", "Choose the best answer.", ["Deterministic disposal of IDisposable resources", "Namespace aliases only", "Thread creation", "Exception message formatting"], 0, "using ensures an IDisposable resource is disposed when its scope ends."]
        ],
        advanced: [
          ["What does a C# record provide by default?", "Choose the best answer.", ["Value-based equality behavior", "Thread safety for all members", "Deep immutability", "Automatic database persistence"], 0, "Records synthesize value-based equality; their referenced data is not automatically deeply immutable."],
          ["What is IAsyncEnumerable<T> designed for?", "Choose the best answer.", ["Asynchronously producing a sequence of values", "Synchronous random access", "Declaring a database schema", "Creating a UI layout"], 0, "IAsyncEnumerable<T> supports asynchronous iteration with await foreach."],
          ["What does await using support?", "Choose the best answer.", ["Asynchronous disposal of IAsyncDisposable resources", "Running every method on a new thread", "Synchronous file parsing", "Creating an async iterator"], 0, "await using waits for asynchronous resource cleanup."],
          ["What is a Span<T>?", "Choose the best answer.", ["A stack-only view over contiguous memory", "An owning resizable collection", "A database query", "A task scheduler"], 0, "Span<T> provides a ref-struct view over contiguous memory without owning it."],
          ["What does ConfigureAwait(false) commonly request in library code?", "Choose the best answer.", ["Do not require resuming on the captured synchronization context", "Run synchronously", "Suppress every exception", "Cancel the awaited operation"], 0, "It avoids requiring the captured synchronization context for the continuation."]
        ]
      }
    };

    const japaneseWordBank = {
      N5: [
        ["水", "みず", "water"], ["学生", "がくせい", "student"], ["学校", "がっこう", "school"],
        ["先生", "せんせい", "teacher"], ["山", "やま", "mountain"], ["川", "かわ", "river"],
        ["友達", "ともだち", "friend"], ["時間", "じかん", "time"], ["食べる", "たべる", "to eat"],
        ["飲む", "のむ", "to drink"], ["大きい", "おおきい", "big"], ["新しい", "あたらしい", "new"]
      ],
      N4: [
        ["必要", "ひつよう", "necessary"], ["経験", "けいけん", "experience"], ["旅行", "りょこう", "trip"],
        ["意見", "いけん", "opinion"], ["運転", "うんてん", "driving"], ["受付", "うけつけ", "reception"],
        ["相談", "そうだん", "consultation"], ["決める", "きめる", "to decide"], ["続ける", "つづける", "to continue"],
        ["安心", "あんしん", "relief"], ["故障", "こしょう", "breakdown"], ["遅れる", "おくれる", "to be late"]
      ],
      N3: [
        ["改善", "かいぜん", "improvement"], ["影響", "えいきょう", "influence"], ["状況", "じょうきょう", "situation"],
        ["確認", "かくにん", "confirmation"], ["特徴", "とくちょう", "characteristic"], ["維持", "いじ", "maintenance"],
        ["準備", "じゅんび", "preparation"], ["選択", "せんたく", "choice"], ["判断", "はんだん", "judgment"],
        ["割合", "わりあい", "proportion"], ["範囲", "はんい", "scope"], ["原因", "げんいん", "cause"]
      ],
      N2: [
        ["著しい", "いちじるしい", "remarkable"], ["促す", "うながす", "to encourage"], ["防ぐ", "ふせぐ", "to prevent"],
        ["伴う", "ともなう", "to accompany"], ["適切", "てきせつ", "appropriate"], ["傾向", "けいこう", "tendency"],
        ["導入", "どうにゅう", "introduction"], ["把握", "はあく", "understanding"], ["余裕", "よゆう", "leeway"],
        ["検討", "けんとう", "consideration"], ["確保", "かくほ", "to secure"], ["補う", "おぎなう", "to supplement"]
      ],
      N1: [
        ["懸念", "けねん", "concern"], ["遂げる", "とげる", "to accomplish"], ["乏しい", "とぼしい", "scarce"],
        ["妨げる", "さまたげる", "to obstruct"], ["遵守", "じゅんしゅ", "compliance"], ["顕著", "けんちょ", "remarkable"],
        ["譲歩", "じょうほ", "concession"], ["携わる", "たずさわる", "to engage in"], ["斬新", "ざんしん", "innovative"],
        ["一貫", "いっかん", "consistency"], ["網羅", "もうら", "comprehensive coverage"], ["打開", "だかい", "breakthrough"]
      ]
    };
    const japaneseGrammarBank = {
      N5: [
        ["わたし___学生です。", "Choose the particle that completes the sentence.", ["は", "を", "で", "に"], 0, "は marks the topic: “I am a student.”"],
        ["毎朝、パン___食べます。", "Choose the particle that completes the sentence.", ["を", "が", "に", "へ"], 0, "を marks the direct object of 食べます."],
        ["学校___行きます。", "Choose the particle that completes the sentence.", ["へ", "を", "で", "が"], 0, "へ marks the direction of travel: going to school."],
        ["これは友だち___本です。", "Choose the particle that completes the sentence.", ["の", "を", "に", "で"], 0, "の links the owner to the noun: a friend's book."],
        ["コーヒーを飲み___。", "Choose the polite verb ending.", ["ます", "です", "でした", "ませんか"], 0, "ます makes the verb 飲む polite present: 飲みます."],
        ["週末、友だち___映画を見ました。", "Choose the particle meaning “with.”", ["と", "を", "で", "が"], 0, "と marks a companion: 友だちと means “with a friend.”"],
        ["図書館___本を読みます。", "Choose the particle for the place where an action happens.", ["で", "に", "を", "へ"], 0, "で marks the location of an action: reading takes place at the library."],
        ["机の上___本があります。", "Choose the particle for the location where something exists.", ["に", "で", "を", "へ"], 0, "に marks the location of existence with あります."],
        ["昨日、学校へ___。", "Choose the polite past form of 行きます.", ["行きました", "行きます", "行きません", "行きましょう"], 0, "ました marks a completed action in the past: 昨日学校へ行きました."],
        ["ここで写真を___もいいですか。", "Complete the permission expression.", ["撮って", "撮る", "撮った", "撮らない"], 0, "て-form + もいいですか asks whether an action is permitted."]
      ],
      N4: [
        ["日本に行ったことが___。", "Complete the experience expression.", ["あります", "います", "します", "なります"], 0, "たことがあります expresses having done something before."],
        ["音楽を聞き___勉強します。", "Complete the sentence meaning “study while listening.”", ["ながら", "ので", "まで", "より"], 0, "ながら connects two actions done at the same time."],
        ["雨が降っている___、出かけません。", "Choose the connector meaning “because.”", ["ので", "のに", "でも", "なら"], 0, "ので gives a reason: because it is raining."],
        ["毎日漢字を勉強する___しています。", "Complete the expression for trying to make a habit.", ["ように", "ことに", "ために", "そうに"], 0, "ようにしています describes an effort or habit."],
        ["明日は早く起きる___です。", "Complete the expression for an intention.", ["つもり", "はず", "ところ", "ばかり"], 0, "つもりです expresses a plan or intention."],
        ["駅に___、電話してください。", "Complete the expression meaning “when/after you arrive.”", ["着いたら", "着くので", "着きながら", "着いても"], 0, "たら can mark a condition or the next action after an event: when you arrive, call."],
        ["電気をつけた___、寝てしまいました。", "Complete the expression meaning “with the light left on.”", ["まま", "ため", "そう", "ほど"], 0, "たまま describes leaving something in the resulting state."],
        ["忘れない___、メモしておきます。", "Complete the expression meaning “so that I do not forget.”", ["ように", "ことに", "ところに", "ばかりに"], 0, "ないように expresses a purpose or desired result to avoid."],
        ["雨が降っている___、試合は行われました。", "Choose the connector meaning “even though.”", ["のに", "ので", "ため", "なら"], 0, "のに marks an unexpected contrast: the match took place despite the rain."],
        ["毎朝、走る___にしています。", "Complete the expression for making a decision/habit.", ["こと", "もの", "ところ", "わけ"], 0, "ことにしています describes a rule or habit the speaker has decided to keep."]
      ],
      N3: [
        ["忙しい___、手伝ってくれた。", "Choose the connector meaning “even though.”", ["のに", "ので", "ために", "ながら"], 0, "のに marks an unexpected contrast: even though they were busy, they helped."],
        ["説明書を読んだ___、操作してください。", "Complete the expression meaning “after doing.”", ["上で", "最中に", "ばかりで", "ところを"], 0, "た上で means to do something after completing the first action."],
        ["毎日練習する___している。", "Complete the expression for making an effort.", ["ように", "ことが", "ものを", "ばかり"], 0, "ようにしている describes an ongoing effort or routine."],
        ["この問題は専門家___解けなかった。", "Complete the expression meaning “even experts.”", ["でさえ", "にして", "として", "について"], 0, "でさえ adds emphasis meaning “even.”"],
        ["事故の原因___、現在調査中です。", "Choose the particle meaning “about.”", ["について", "によって", "として", "にとって"], 0, "について means “about” or “regarding.”"],
        ["天気予報___、明日は雨が降るそうです。", "Choose the phrase meaning “according to.”", ["によると", "に対して", "にかけて", "にとって"], 0, "によると identifies the source of reported information."],
        ["空が暗くなってきた。雨が降り___だ。", "Choose the expression for something that looks likely to happen.", ["そう", "よう", "らしいに", "ため"], 0, "Verb stem + そうだ expresses an appearance or immediate likelihood."],
        ["この店は安い___、料理もおいしい。", "Choose the expression meaning “in addition to.”", ["上に", "末に", "最中に", "たびに"], 0, "上に adds a second characteristic: besides being inexpensive, the food is good."],
        ["内容を確認した___、申し込んでください。", "Complete the expression meaning “after confirming.”", ["上で", "一方で", "ばかりで", "最中で"], 0, "た上で means to do the next action after first completing/checking something."],
        ["努力した___、結果が出るとは限らない。", "Choose the expression meaning “even if one makes an effort.”", ["からといって", "によると", "にかけて", "最中に"], 0, "からといって rejects an automatic conclusion based on the preceding fact."]
      ],
      N2: [
        ["努力した___、必ず成功するとは限らない。", "Complete the expression meaning “just because…doesn't mean.”", ["からといって", "ことから", "にしたがって", "とともに"], 0, "からといって…とは限らない denies that one fact guarantees another."],
        ["経験を積む___、判断が速くなった。", "Complete the expression meaning “as.”", ["につれて", "に対して", "に加えて", "を通じて"], 0, "につれて describes two changes progressing together."],
        ["計画を変更せざるを___。", "Complete the expression meaning “have no choice but to.”", ["得ない", "問わない", "及ばない", "過ぎない"], 0, "せざるを得ない means there is no choice but to do something."],
        ["天候___、イベントは開催します。", "Complete the expression meaning “regardless of.”", ["にかかわらず", "に応じて", "に基づいて", "に先立って"], 0, "にかかわらず means “regardless of.”"],
        ["準備が整い___、受付を開始します。", "Complete the expression meaning “as soon as.”", ["次第", "以来", "一方", "限り"], 0, "次第 means “as soon as” in this construction."],
        ["人口の増加___、住宅の需要も高まっている。", "Choose the expression meaning “along with / as a result of.”", ["に伴って", "に反して", "に限って", "を問わず"], 0, "に伴って describes a change that accompanies another change."],
        ["希望者の人数___、部屋を用意します。", "Choose the expression meaning “according to / in response to.”", ["に応じて", "に先立って", "にかかわらず", "にとって"], 0, "に応じて means that the response changes according to a condition or need."],
        ["検討を重ねた結果、計画を延期せざるを___。", "Complete the expression meaning “have no choice but to.”", ["得なかった", "問わなかった", "及ばなかった", "過ぎなかった"], 0, "得なかった is the past form in せざるを得なかった: had no choice but to postpone."],
        ["過去の事例を___、新しい基準を作成した。", "Choose the expression meaning “based on.”", ["踏まえて", "問わず", "限って", "先立って"], 0, "を踏まえて means to take prior information into account as a basis."],
        ["この制度は年齢___、誰でも利用できます。", "Choose the expression meaning “regardless of.”", ["にかかわらず", "に応じて", "につれて", "に伴って"], 0, "にかかわらず means the result does not depend on age."]
      ],
      N1: [
        ["この計画を実施する___、関係者全員の合意が必要だ。", "Complete the expression meaning “when undertaking.”", ["にあたって", "にかけて", "に沿って", "に限って"], 0, "にあたって is used for an important occasion or undertaking."],
        ["彼女は疲れていた___、最後まで作業を続けた。", "Complete the expression meaning “despite.”", ["にもかかわらず", "にしたところで", "に基づいて", "に先駆けて"], 0, "にもかかわらず introduces a contrast: despite being tired."],
        ["調査結果を踏まえた___、対策を決定した。", "Complete the expression meaning “after considering.”", ["上で", "末に", "最中に", "次第で"], 0, "た上で means a decision was made after considering the results."],
        ["景気の回復___、雇用も改善してきた。", "Complete the expression meaning “along with.”", ["とともに", "に反して", "を問わず", "に限らず"], 0, "とともに describes changes that occur together."],
        ["彼は何も言わ___、部屋を出ていった。", "Complete the expression meaning “without doing.”", ["ずに", "ながら", "たびに", "かねて"], 0, "ずに means “without doing”; 言わずに means without saying anything."],
        ["今回の成果は、長年の努力のたまもの___。", "Choose the expression meaning “nothing other than.”", ["にほかならない", "にすぎない", "を禁じ得ない", "に先立つ"], 0, "にほかならない strongly identifies something as exactly the stated cause or nature."],
        ["結果の___にかかわらず、参加者全員に連絡します。", "Complete the formal expression meaning “regardless of the outcome.”", ["いかん", "いかに", "いかなる", "いかほど"], 0, "名詞 + のいかんにかかわらず means regardless of that matter's result or state."],
        ["議論を重ねた末、計画を見直す___至った。", "Complete the expression meaning “came to / eventually.”", ["に", "を", "で", "と"], 0, "に至る describes reaching a result or stage after a process."],
        ["その説明は誤解を招き___。", "Complete the expression meaning “might lead to.”", ["かねない", "かねる", "きれない", "得ない"], 0, "かねない indicates a real possibility, often of an undesirable result."],
        ["立場の違い___、共通の課題について話し合う必要がある。", "Choose the expression meaning “regardless of.”", ["を問わず", "に応じて", "につれて", "に先立って"], 0, "を問わず means without regard to; the discussion is needed regardless of differences."]
      ]
    };

  const japaneseReadingBank = {
    N5: [
      ["たけしさんは何で学校へ行きますか。", "Read the passage and choose the correct answer.", ["バスで", "歩いて", "自転車で", "電車で"], 1, "たけしさんは歩いて学校へ行きます。", "たけしさんは毎朝七時に起きます。朝ごはんを食べてから、歩いて学校へ行きます。学校は家から十五分です。"],
      ["二人は何時に家へ帰りましたか。", "Read the passage and choose the correct answer.", ["一時", "二時", "三時", "四時"], 2, "二人は三時に家へ帰りました。", "日曜日に妹と公園へ行きました。公園で犬と遊んで、三時に家に帰りました。"]
    ],
    N4: [
      ["みきさんたちは映画を見る前に何をしますか。", "Read the passage and choose the correct answer.", ["昼ごはんを食べます", "公園を散歩します", "家族に電話します", "切符を買います"], 0, "映画を見る前に、喫茶店で昼ごはんを食べます。", "来週の金曜日、みきさんは友達と駅の前で会う約束をしました。雨が降るそうなので、駅から近い喫茶店で昼ごはんを食べてから映画を見ることにしました。"],
      ["日曜日に本を返す人はどうしますか。", "Read the notice and choose the correct answer.", ["カウンターに置きます", "返却ポストに入れます", "電話で連絡します", "月曜日まで持っています"], 1, "日曜日は休館日ですが、返却ポストは使えます。", "図書館のお知らせ：開館時間は月曜日から金曜日まで午前九時から午後七時までです。土曜日は午後五時に閉まります。日曜日は休館です。本は入口の返却ポストに返せます。"]
    ],
    N3: [
      ["会議の場所が変わったのはなぜですか。", "Read the message and choose the correct answer.", ["電車が遅れているから", "参加者が少ないから", "会議室が使えないから", "資料がまだできていないから"], 2, "予約した会議室が使えなくなったため、オンラインに変更されました。", "田中さんへ。明日の会議ですが、予約した会議室が急に使えなくなりました。資料は予定どおり準備できていますので、会議は午前十時からオンラインで行います。接続先はあとで送ります。"],
      ["新しい回収場所はどこですか。", "Read the notice and choose the correct answer.", ["駅の入口", "公園の北側", "市役所の中", "学校の駐車場"], 1, "回収場所は公園の北側にある建物の前です。", "地域のお知らせ：今月から古い電池の回収場所が変わります。これまでは駅の入口でしたが、来週から公園の北側にある建物の前に箱を置きます。回収日は毎月第一土曜日です。"]
    ],
    N2: [
      ["筆者が朝歩くようになった理由は何ですか。", "Read the passage and choose the correct answer.", ["運動の時間を増やすため", "町の変化に気づくため", "電車代を節約するため", "通勤時間を短くするため"], 1, "歩くことで、電車では見落としていた町の様子に気づいたとあります。", "以前の私は、通勤にいつも電車を使っていた。ある日、駅の一つ前で降りて歩いてみると、店の入れ替わりや季節ごとの花に気づいた。それ以来、時間に余裕のある日は歩くことにしている。運動が目的というより、町を知る楽しみが大きい。"],
      ["参加者は変更後、どのように会議に参加しますか。", "Read the announcement and choose the correct answer.", ["予定どおり会議室に集まる", "資料だけ事前に提出する", "自宅からオンラインで参加する", "翌週に延期して参加する"], 2, "会場の工事のため、参加者は自宅からオンラインで出席します。", "お知らせ：来週火曜日の説明会は、会場の工事が終わらないため、予定時刻は変えずにオンラインで開催します。参加用のリンクは前日までに送ります。資料は当日画面に表示しますので、印刷する必要はありません。"]
    ],
    N1: [
      ["筆者が最も重視している読書会の役割は何ですか。", "Read the passage and choose the correct answer.", ["本の内容を短くまとめること", "参加者の解釈を一つにそろえること", "自分の前提を問い直す機会を作ること", "多くの本を速く読み終えること"], 2, "異なる読み方に触れ、自分の前提を問い直せる点に価値があると述べています。", "読書会を始めた当初、私は本の要点を効率よく共有する場にしたいと考えていた。しかし、参加者の意見が一致しないときほど、議論は深まる。自分が当然だと思っていた読み方が、他者には別の意味を持つと気づかされるからだ。読書会の価値は、結論をそろえることより、解釈の前提を問い直すことにある。"],
      ["筆者が「第三の場所」に期待していることは何ですか。", "Read the passage and choose the correct answer.", ["消費を促す新しい商業施設", "地域の人が自然に交流できる場", "住宅地から人を遠ざける仕組み", "公共サービスを減らす方法"], 1, "利益や用事だけを目的とせず、人々が自然に関われる場所を期待しています。", "都市の公共空間を論じる際、施設の数や利用者数だけでは実態を捉えきれない。重要なのは、特定の目的がなくても人が滞在し、異なる背景を持つ人々が緩やかに関われる余地である。こうした「第三の場所」は、行政が一方的に設計するものというより、地域の習慣とともに育つものだろう。"]
    ]
  };

  const japaneseListeningBank = {
    N5: [
      ["女の人は土曜日に何をしますか。", "Listen to the conversation and choose the correct answer.", ["本屋へ行きます", "図書館へ行きます", "公園で走ります", "家で映画を見ます"], 1, "女の人は土曜日に図書館へ行くと言っています。", "男の人：土曜日は何をしますか。女の人：図書館へ行きます。本を返して、新しい本を借ります。男の人：いいですね。"],
      ["二人は何時に会いますか。", "Listen to the conversation and choose the correct answer.", ["二時", "二時十分", "二時半", "三時"], 1, "二人は映画が始まる二時半の二十分前、二時十分に会います。", "女の人：映画は何時に始まりますか。男の人：二時半です。女の人：じゃあ、二時十分に駅で会いましょう。"]
    ],
    N4: [
      ["会議は何時に始まりますか。", "Listen to the conversation and choose the correct answer.", ["九時", "九時半", "十時", "十時半"], 2, "バスの遅れを考えて、会議は十時に始まります。", "女の人：明日の会議は九時からでしたね。男の人：バスが遅れるそうです。みんなが着いてから始められるように、十時に変更しましょう。女の人：わかりました。"],
      ["男の人は昼ごはんに何を注文しましたか。", "Listen to the conversation and choose the correct answer.", ["カレーとコーヒー", "魚の定食とお茶", "サンドイッチと水", "魚の定食とコーヒー"], 1, "男の人は魚の定食とお茶を注文しました。", "店員：ご注文はお決まりですか。男の人：魚の定食をお願いします。店員：飲み物はいかがですか。男の人：お茶をください。コーヒーは食事のあとにします。"]
    ],
    N3: [
      ["会議は何号室で行われますか。", "Listen to the announcement and choose the correct answer.", ["201号室", "202号室", "204号室", "205号室"], 2, "会議室は201号室から204号室に変更されました。", "お知らせします。午後三時からの企画会議は、予定していた201号室ではなく、204号室で行います。開始時刻に変更はありません。資料は部屋に用意してあります。"],
      ["男の人は次に何をしますか。", "Listen to the conversation and choose the correct answer.", ["駅で友達を待つ", "ホテルに到着時刻を連絡する", "別の電車に乗り換える", "旅行を中止する"], 1, "電車が遅れているため、男の人はホテルに到着時刻を連絡します。", "女の人：電車が二十分遅れているそうですよ。ホテルへの到着も遅れそうですね。男の人：そうですね。予約を取り消されないように、先にホテルへ電話します。"]
    ],
    N2: [
      ["担当者は会議の前に何をしますか。", "Listen to the conversation and choose the correct answer.", ["資料の最終版を送る", "会議室を予約する", "顧客に電話をする", "議事録を作成する"], 0, "担当者は正午までに資料の最終版を送ります。", "上司：午後の会議までに、資料は間に合いそうですか。担当者：はい。内容を確認して、最終版を正午までに皆さんへ送ります。そのあと、会議室の準備をします。"],
      ["会社が在宅勤務に切り替えたのはなぜですか。", "Listen to the announcement and choose the correct answer.", ["電力設備の点検があるため", "大雪で交通機関が止まるため", "オフィスの改装が始まるため", "全員が研修に参加するため"], 1, "大雪で交通機関に影響が出る予報のため、在宅勤務になりました。", "明日は大雪が予想され、朝から交通機関に影響が出る可能性があります。そのため、出社が必要な業務を除き、社員は自宅で勤務してください。予定していた社内会議はオンラインで行います。"]
    ],
    N1: [
      ["研究者が結果を再検討したのはなぜですか。", "Listen to the talk and choose the correct answer.", ["測定器に故障が見つかったから", "対象者の年齢が結果に影響した可能性があるから", "研究期間が予定より短かったから", "先行研究と同じ結論になったから"], 1, "対象者の年齢構成が結果に影響した可能性に気づき、再検討しています。", "今回の調査では、予想に反して年齢の高い参加者ほど新しい方法を高く評価しました。当初は経験の差によるものと考えましたが、年齢構成に偏りがあった可能性も否定できません。そこで、年齢層ごとにデータを分け、追加の分析を行うことにしました。"],
      ["住民が駐車場より木を残す案を選んだ理由は何ですか。", "Listen to the discussion and choose the correct answer.", ["建設費が最も安かったから", "近隣の店が反対したから", "日常的に使える木陰の価値を重視したから", "駐車場を作る技術がなかったから"], 2, "住民は、通り道や休憩場所として毎日使える木陰を重視しました。", "司会：空き地を駐車場にする案と、木を残して小さな広場にする案があります。参加者：車を止める場所も必要ですが、この木陰は子どもの通学路や高齢者の休憩場所になっています。毎日使う人の意見を考えると、木を残す案がよいと思います。"]
    ]
  };

  const ieltsQuestionBank = {
    beginner: {
      vocabulary: [
        ["The word “rapid” is closest in meaning to:", "Choose the closest meaning.", ["quick", "quiet", "careful", "rare"], 0, "Rapid means happening or moving quickly.", "vocabulary"],
        ["Choose the best word: The library has a wide ___ of books.", "Complete the common word pair.", ["range", "row", "result", "reason"], 0, "A wide range means a large variety.", "vocabulary"]
      ],
      grammar: [
        ["Many students ___ English every day.", "Choose the correct verb form.", ["studies", "study", "studying", "is study"], 1, "Use the base verb with the plural subject “students.”", "grammar"],
        ["We have lived here ___ 2022.", "Choose the correct time word.", ["for", "since", "during", "while"], 1, "Use since with the point when something began.", "grammar"]
      ],
      reading: [
        ["When does the library close on Saturday?", "Read the notice and choose the correct answer.", ["At 4 p.m.", "At 5 p.m.", "At 6 p.m.", "At 7 p.m."], 1, "The Saturday closing time is 5 p.m.", "reading", "COMMUNITY LIBRARY\nThe library is open from 9 a.m. to 7 p.m. Monday to Friday, and from 10 a.m. to 5 p.m. on Saturday. It is closed on Sundays. Study rooms should be booked online."],
        ["What should visitors do to use a study room?", "Read the notice and choose the correct answer.", ["Ask at the entrance", "Book it online", "Arrive before 9 a.m.", "Bring a library card photo"], 1, "The notice says study rooms should be booked online.", "reading", "COMMUNITY LIBRARY\nThe library is open from 9 a.m. to 7 p.m. Monday to Friday, and from 10 a.m. to 5 p.m. on Saturday. It is closed on Sundays. Study rooms should be booked online."]
      ],
      listening: [
        ["Where will the friends meet?", "Listen and choose the correct answer.", ["At the station", "Outside the museum", "At the cafe", "In the park"], 2, "They decide to meet outside the cafe.", "listening", "A: Shall we meet at the station at ten? B: The cafe beside the museum is easier to find. A: Great, I will meet you outside the cafe."],
        ["What time will they meet?", "Listen and choose the correct answer.", ["9:30", "10:00", "10:15", "10:30"], 1, "They agree to meet at ten o'clock.", "listening", "A: Shall we meet at the station at ten? B: The cafe beside the museum is easier to find. A: Great, I will meet you outside the cafe at ten."]
      ],
      exam: [
        ["In a reading test, what is skimming mainly used for?", "Choose the best test strategy.", ["Finding the general idea quickly", "Checking every unfamiliar word", "Memorizing the first sentence", "Translating the whole text"], 0, "Skimming means reading quickly to understand the general topic and structure.", "exam"],
        ["You do not know a word in a passage. What is a useful first step?", "Choose the best test strategy.", ["Stop and use a dictionary", "Use nearby clues to guess its meaning", "Skip the entire paragraph", "Choose the longest answer"], 1, "Context clues around the word can help you infer a likely meaning.", "exam"]
      ]
    },
    intermediate: {
      vocabulary: [
        ["Choose the closest meaning to “maintain” in: “The city maintains the park.”", "Choose the closest meaning.", ["Keeps in good condition", "Plans to remove", "Measures the size of", "Visits occasionally"], 0, "Here, maintain means to keep something in good condition.", "vocabulary"],
        ["The new bus route is more ___ because it runs every ten minutes.", "Choose the best word.", ["frequent", "distant", "ordinary", "silent"], 0, "Frequent means happening often; every ten minutes describes frequency.", "vocabulary"]
      ],
      grammar: [
        ["Although the first plan was cheaper, the team ___ the safer option.", "Choose the correct verb form.", ["choose", "chooses", "chose", "choosing"], 2, "The past-time context calls for the past form chose.", "grammar"],
        ["The report, ___ was published in May, compares three cities.", "Choose the correct relative pronoun.", ["who", "which", "where", "whose"], 1, "Use which for a non-defining clause referring to a thing.", "grammar"]
      ],
      reading: [
        ["Why did the town add more trees to the square?", "Read the passage and choose the correct answer.", ["To reduce heat and provide shade", "To create space for more parking", "To attract larger shops", "To make the square smaller"], 0, "The passage says the trees cool the square and provide shade.", "reading", "A town centre project has replaced several paved areas with trees and benches. During hot weather, the shaded square is cooler than nearby streets. Local shops initially worried that construction would reduce visits, but weekend foot traffic has since increased."],
        ["What happened to weekend visits after the project?", "Read the passage and choose the correct answer.", ["They increased", "They stayed exactly the same", "They stopped", "They decreased sharply"], 0, "Weekend foot traffic increased after the construction.", "reading", "A town centre project has replaced several paved areas with trees and benches. During hot weather, the shaded square is cooler than nearby streets. Local shops initially worried that construction would reduce visits, but weekend foot traffic has since increased."]
      ],
      listening: [
        ["Why was the appointment moved?", "Listen and choose the correct answer.", ["The specialist was unavailable", "The patient requested a different clinic", "The records were missing", "The clinic was closed all day"], 0, "The receptionist explains that the specialist is unavailable on Tuesday.", "listening", "Receptionist: Your appointment was scheduled for Tuesday morning. The specialist will be away then, so we can offer Wednesday at eleven or Thursday at three. Caller: Wednesday would be best, thank you."],
        ["Which new appointment did the caller choose?", "Listen and choose the correct answer.", ["Wednesday at eleven", "Wednesday at three", "Thursday at eleven", "Thursday at three"], 0, "The caller selects Wednesday at eleven.", "listening", "Receptionist: Your appointment was scheduled for Tuesday morning. The specialist will be away then, so we can offer Wednesday at eleven or Thursday at three. Caller: Wednesday would be best, thank you."]
      ],
      exam: [
        ["A reading question asks for the writer’s main point. Which approach is best?", "Choose the best test strategy.", ["Compare the whole passage, especially its opening and conclusion", "Select a detail from the middle", "Choose the most technical word", "Read only the title"], 0, "Main-point questions require the overall argument, not one supporting detail.", "exam"],
        ["In IELTS listening, what should you do when you miss one answer?", "Choose the best test strategy.", ["Keep listening for the next answer", "Stop and replay the audio", "Leave the rest blank", "Change all earlier answers"], 0, "Move on quickly so one missed detail does not cause you to miss later answers.", "exam"]
      ]
    },
    advanced: {
      vocabulary: [
        ["In an academic passage, “mitigate the effects” most nearly means:", "Choose the closest meaning.", ["Make the effects less severe", "Prove the effects are permanent", "Measure the effects precisely", "Make the effects more visible"], 0, "Mitigate means to reduce the severity or harmful impact of something.", "vocabulary"],
        ["The evidence was ___; it supported the conclusion from several independent sources.", "Choose the best word.", ["compelling", "temporary", "casual", "limited"], 0, "Compelling evidence is convincing and persuasive.", "vocabulary"]
      ],
      grammar: [
        ["Had the survey included more participants, the results ___ more reliable.", "Choose the correct conditional form.", ["would be", "would have been", "will be", "are"], 1, "This is a third conditional: had + past participle, would have + past participle.", "grammar"],
        ["The policy was introduced, ___ concerns raised during consultation.", "Choose the best connector.", ["despite", "because", "unless", "whereas"], 0, "Despite is followed by a noun phrase and introduces a contrast.", "grammar"]
      ],
      reading: [
        ["What is the writer’s main concern about urban cooling plans?", "Read the passage and choose the correct answer.", ["Their benefits may be unevenly distributed", "They always reduce public transport", "They require no long-term planning", "Their effects can be measured in one day"], 0, "The writer emphasizes that benefits depend on which neighbourhoods receive investment.", "reading", "Urban cooling projects are often assessed by the total area of new green space. That measure can conceal important differences: a city may add parks overall while leaving the hottest, least-resourced neighbourhoods unchanged. Evaluation should therefore consider who can access the new shade, how heat exposure changes locally, and whether maintenance is sustained over time."],
        ["According to the passage, what should evaluation consider?", "Read the passage and choose the correct answer.", ["Access, local heat change, and ongoing maintenance", "Only the total city-wide park area", "The cost of public transport", "The age of every tree"], 0, "The passage names access, local heat exposure, and long-term maintenance.", "reading", "Urban cooling projects are often assessed by the total area of new green space. That measure can conceal important differences: a city may add parks overall while leaving the hottest, least-resourced neighbourhoods unchanged. Evaluation should therefore consider who can access the new shade, how heat exposure changes locally, and whether maintenance is sustained over time."]
      ],
      listening: [
        ["What is the speaker’s main qualification about the pilot results?", "Listen and choose the correct answer.", ["The short trial period limits what can be concluded", "The equipment failed throughout the trial", "No participants completed the survey", "The results apply to every region"], 0, "The speaker cautions that a six-week pilot cannot show whether the effect will last.", "listening", "Speaker: The six-week pilot reduced energy use in the participating buildings. That is encouraging, but the sample was small and the trial took place during a mild season. We should extend the study before applying the same policy across the region."],
        ["What does the speaker recommend next?", "Listen and choose the correct answer.", ["Extend the study before wider use", "End the project immediately", "Replace the buildings", "Publish a final nationwide result"], 0, "The speaker recommends extending the study before regional implementation.", "listening", "Speaker: The six-week pilot reduced energy use in the participating buildings. That is encouraging, but the sample was small and the trial took place during a mild season. We should extend the study before applying the same policy across the region."]
      ],
      exam: [
        ["An answer option repeats words from the passage but changes the claim. What should you do?", "Choose the best test strategy.", ["Check that the meaning matches, not just the vocabulary", "Choose it because the words match", "Ignore the question", "Always select the shortest option"], 0, "IELTS distractors often reuse passage words while changing the relationship or claim.", "exam"],
        ["You have little time left in a reading section. What is the best priority?", "Choose the best test strategy.", ["Answer remaining questions using targeted scanning", "Restart the passage from the beginning", "Spend all remaining time on one word", "Leave every remaining item blank"], 0, "Targeted scanning helps locate relevant facts efficiently under time pressure.", "exam"]
      ]
    }
  };

  const learningLessons = {
    japanese: [
      { id: "jlpt-n5-grammar", level: "N5", category: "grammar", title: "第1章：助詞「は」と「が」", summary: "話題・主語・新しい情報を見分ける", content: [{ label: "文型", text: "名詞 + は + 説明 ／ 名詞 + が + 動作・状態・新しい情報" }, { label: "意味", text: "「は」は文の話題を示し、「が」は主語を示したり、新しく伝える情報に焦点を当てたりします。" }, { label: "例文", text: "わたしは学生です。— わたしについて説明します。\nだれが来ますか。田中さんが来ます。— 質問への答えに焦点があります。" }, { label: "使う場面", text: "「は」は話題を設定するとき、「が」は「だれが？何が？」への答えや、存在・能力を述べるときによく使います。" }, { label: "注意", text: "「は＝主語」「が＝主語以外」と単純に置き換えられません。何を話題にし、何を新しい情報として伝えるかを見ます。" }, { label: "練習", text: "だれが料理をしますか。— 山田さん___料理をします。" }, { label: "答え", text: "が。質問の「だれが」に答える新しい情報なので「山田さんが」です。" }] },
      { id: "jlpt-n5-grammar-particles", level: "N5", category: "grammar", title: "第2章：助詞「を・に・で」", summary: "動作の対象・場所・時間を表す", content: [{ label: "文型", text: "対象 + を + 動詞 ／ 場所 + で + 動作 ／ 時刻 + に + 動作" }, { label: "意味", text: "「を」は動作の対象、「で」は動作が行われる場所、「に」は時刻や到着点などを示します。" }, { label: "例文", text: "水を飲みます。— 水が動作の対象です。\n図書館で勉強します。— 勉強する場所です。\n七時に起きます。— 起きる時刻です。" }, { label: "使う場面", text: "文の中で「何をするか」「どこで行うか」「いつ起きるか」をはっきりさせたいときに使います。" }, { label: "注意", text: "存在の場所は「部屋にいます」、動作の場所は「部屋で勉強します」のように使い分けます。" }, { label: "練習", text: "毎朝、公園___走ります。場所を表す助詞を入れましょう。" }, { label: "答え", text: "で。「走る」という動作を行う場所なので「公園で」です。" }] },
      { id: "jlpt-n5-grammar-verb-forms", level: "N5", category: "grammar", title: "第3章：ます形の時制と否定", summary: "丁寧な現在・過去・否定を作る", content: [{ label: "文型", text: "現在・習慣：行きます ／ 否定：行きません ／ 過去：行きました ／ 過去の否定：行きませんでした" }, { label: "意味", text: "「ます」は丁寧な言い方です。文脈によって習慣やこれからのことを表し、「ました」は過去に終わったことを表します。" }, { label: "例文", text: "毎日、日本語を勉強します。\n昨日、日本語を勉強しました。\n日曜日は学校へ行きません。" }, { label: "使う場面", text: "初対面の人、先生、店員などに丁寧に話すときや、学習の基本的な文を作るときに使います。" }, { label: "注意", text: "過去を表す「昨日」などがあるときは、動詞も過去形にします。「昨日行きます」ではなく「昨日行きました」です。" }, { label: "練習", text: "きのう本を読み___。正しい丁寧な過去形を入れましょう。" }, { label: "答え", text: "ました。「読む」のます形「読みます」を過去にして「読みました」です。" }] },
      { id: "jlpt-n5-vocab", level: "N5", category: "vocabulary", title: "毎日の基本語彙", summary: "身近な名詞と動詞を組み合わせる", content: ["場所：学校（がっこう）、駅（えき）、家（いえ）。", "動作：行く（いく）、食べる（たべる）、飲む（のむ）。", "語彙問題では、単語だけでなく前後の助詞や時間の表現も手がかりにします。"] },
      { id: "jlpt-n5-reading", level: "N5", category: "reading", title: "短い文から情報を探す", summary: "時間・場所・人の名前に注目", content: ["質問を先に読み、探す情報を決めてから本文を読みます。", "時間は「七時」「毎朝」、場所は「学校へ」「家から」のように表れます。", "本文と同じ単語を探すだけでなく、質問に答える情報かどうかを確かめましょう。"] },
      { id: "jlpt-n5-listening", level: "N5", category: "listening", title: "会話の大切な言葉を聞く", summary: "数字・曜日・予定を聞き取る", content: ["会話の前に、何を聞かれるか（いつ・どこ・何）を確認します。", "数字や曜日が出たら、選択肢と比べられるように覚えておきます。", "最初の予定が会話の最後に変わることがあります。最後まで聞きましょう。"] },
      { id: "jlpt-n4-grammar", level: "N4", category: "grammar", title: "第1章：「ながら」で同時の動作", summary: "二つの動作を同時に行う", content: [{ label: "文型", text: "動詞のます形（ますを取る）+ ながら + 主な動作" }, { label: "意味", text: "二つの動作を同時に行うことを表します。後ろの動詞が文の中心となる動作です。" }, { label: "例文", text: "音楽を聞きながら勉強します。\n歩きながらスマートフォンを見ないでください。" }, { label: "使う場面", text: "一人が同じ時間に二つの動作をしていることを説明するときに使います。" }, { label: "注意", text: "ふつう、二つの動作をする人は同じです。別々の人の動作を比べる文には使いません。" }, { label: "練習", text: "コーヒーを飲み___、新聞を読みます。" }, { label: "答え", text: "ながら。「飲みます」から「ます」を取って「飲みながら」にします。" }] },
      { id: "jlpt-n4-grammar-experience", level: "N4", category: "grammar", title: "第2章：「たことがある」経験", summary: "過去に経験したことを話す", content: [{ label: "文型", text: "動詞のた形 + ことがある ／ 経験がない：た形 + ことがない" }, { label: "意味", text: "過去から現在までの経験の有無を表します。特定の一回の出来事より、「経験したことがあるか」を伝えます。" }, { label: "例文", text: "北海道へ行ったことがあります。\n納豆を食べたことがありません。" }, { label: "使う場面", text: "旅行、食事、仕事などについて、これまでに経験したことがあるか話すときに使います。" }, { label: "注意", text: "具体的な過去の時刻を述べる文とは区別します。「去年行ったことがあります」より「去年行きました」が自然です。" }, { label: "練習", text: "富士山に登った経験があります。文を完成させましょう：富士山に登ったことが___。" }, { label: "答え", text: "あります。「たことがあります」で過去の経験を表します。" }] },
      { id: "jlpt-n4-grammar-tara", level: "N4", category: "grammar", title: "第3章：「たら」で条件と次の行動", summary: "「もし〜なら」「〜した後で」を表す", content: [{ label: "文型", text: "動詞のた形 + ら、結果・依頼・提案" }, { label: "意味", text: "条件を表すほか、前の動作が終わった後に次の動作をする順序も表します。" }, { label: "例文", text: "駅に着いたら、電話してください。— 到着した後で電話します。\n時間があったら、映画を見ます。— 時間がある場合に見ます。" }, { label: "使う場面", text: "条件付きの予定や、ある動作の後に続く行動を伝えるときに使います。" }, { label: "注意", text: "「たら」の前が必ず過去の出来事とは限りません。未来の条件にも使えます。" }, { label: "練習", text: "仕事が終わっ___、買い物に行きます。" }, { label: "答え", text: "たら。「終わった後で買い物に行く」という順序を表します。" }] },
      { id: "jlpt-n4-vocab", level: "N4", category: "vocabulary", title: "生活場面の語彙", summary: "移動・予定・依頼の語を整理", content: ["予定：約束（やくそく）、来週（らいしゅう）、つもり。", "移動：駅（えき）、乗り換える（のりかえる）、間に合う（まにあう）。", "語彙を例文と一緒に覚えると、使い方や助詞も身につきます。"] },
      { id: "jlpt-n4-reading", level: "N4", category: "reading", title: "案内文の条件を読み取る", summary: "曜日・時間・例外を確認", content: ["案内文では、利用できる日とできない日を分けて確認します。", "「ただし」「〜の場合」などは、大切な例外を示すことがあります。", "質問の条件と、本文の曜日や時間が一致するか照らし合わせます。"] },
      { id: "jlpt-n4-listening", level: "N4", category: "listening", title: "予定変更を聞き取る", summary: "変更前と変更後を区別", content: ["「でも」「それで」「じゃあ」の後に、予定の変更が出ることがあります。", "変更前の時刻や場所ではなく、会話の最後に決まった内容を選びます。", "理由も聞くと、どの情報が最終決定か判断しやすくなります。"] },
      { id: "jlpt-n3-grammar", level: "N3", category: "grammar", title: "第1章：逆接の「のに」と「ながら」", summary: "対照と同時動作を区別する", content: [{ label: "文型", text: "普通形 + のに + 予想と異なる結果 ／ 動詞ます形（ますを取る）+ ながら + 主な動作" }, { label: "意味", text: "「のに」は期待と違う結果を示します。「ながら」は同じ人が二つの動作を同時に行うことを示します。" }, { label: "例文", text: "薬を飲んだのに、熱が下がりません。\n音楽を聞きながら、料理をします。" }, { label: "使う場面", text: "事実に反する意外な結果を述べるなら「のに」、同時に行う動作を述べるなら「ながら」を使います。" }, { label: "注意", text: "「ながら」は逆接にもなります（知っていながら言わなかった）。意味は文脈と動詞の形で判断します。" }, { label: "練習", text: "毎日練習した___、試合に負けてしまった。" }, { label: "答え", text: "のに。練習したことから期待される結果と、負けた結果が対照的です。" }] },
      { id: "jlpt-n3-grammar-hearsay", level: "N3", category: "grammar", title: "第2章：「そうだ」見た目と伝聞", summary: "様態と人から聞いた情報を区別する", content: [{ label: "文型", text: "様態：動詞ます形（ますを取る）+ そうだ ／ 伝聞：普通形 + そうだ" }, { label: "意味", text: "様態の「そうだ」は見た目から判断した様子、伝聞の「そうだ」は他から聞いた情報を表します。" }, { label: "例文", text: "雨が降りそうです。— 空の様子から判断しています。\n天気予報によると、明日は雨が降るそうです。— 情報源から聞きました。" }, { label: "使う場面", text: "自分の目で見た様子を伝えるときと、ニュース・人・資料から得た情報を伝えるときに使い分けます。" }, { label: "注意", text: "伝聞の「そうだ」は「降るそうだ」のように普通形につなぎ、様態は動詞のます形から「ます」を取ってつなぎます。" }, { label: "練習", text: "ニュースで聞きました。来週、新しい駅ができる___です。" }, { label: "答え", text: "そう。「できるそうです」は聞いた情報を伝える形です。" }] },
      { id: "jlpt-n3-grammar-purpose", level: "N3", category: "grammar", title: "第3章：「ように」と「ために」目的の表現", summary: "目的・到達したい状態を表す", content: [{ label: "文型", text: "動詞辞書形・ない形 + ように ／ 意志動詞辞書形 + ために" }, { label: "意味", text: "「ために」は目的をはっきり述べます。「ように」は能力・状態の変化や、実現を目指す状態を表すことが多いです。" }, { label: "例文", text: "試験に合格するために、毎日勉強します。\n漢字が読めるように、毎日練習します。\n忘れないように、予定をメモします。" }, { label: "使う場面", text: "自分の意志で行う具体的な目的なら「ために」、能力や状態の実現・維持を目指すときは「ように」がよく使われます。" }, { label: "注意", text: "前に可能形・ない形が来る場合は「ように」が自然です。「読めるために」ではなく「読めるように」とします。" }, { label: "練習", text: "日本語で話せる___、毎日会話を練習しています。" }, { label: "答え", text: "ように。可能形「話せる」が示す能力の実現を目指しています。" }] },
      { id: "jlpt-n3-vocab", level: "N3", category: "vocabulary", title: "似た意味の語を文脈で選ぶ", summary: "単語の使われる場面を確認", content: ["「確認」は正しいか調べること、「判断」は状況から決めることです。", "選択肢の意味だけでなく、文の目的語や動詞との組み合わせを見ます。", "覚えた語を短い例文で使うと、似た語の違いが分かりやすくなります。"] },
      { id: "jlpt-n3-reading", level: "N3", category: "reading", title: "理由と結論をつなげて読む", summary: "接続表現が示す論理を追う", content: ["「そのため」「一方」「しかし」は、文と文の関係を示します。", "理由を説明する文と、筆者の結論を別々に見つけましょう。", "選択肢が本文の一部だけでなく、理由から結論まで一致するか確認します。"] },
      { id: "jlpt-n3-listening", level: "N3", category: "listening", title: "会話から次の行動を予測する", summary: "困りごとと解決策を聞く", content: ["「次に何をしますか」という質問では、会話の最後に決まった行動を探します。", "問題点、その理由、提案、最終決定の順に整理して聞きます。", "提案だけで終わったのか、相手が同意して決定したのかにも注意します。"] },
      { id: "jlpt-n2-grammar", level: "N2", category: "grammar", title: "第1章：「からといって」必ずしもそうとは限らない", summary: "一つの理由だけで結論を決めない", content: [{ label: "文型", text: "普通形 + からといって + 必ずしも／とは限らない・わけではない" }, { label: "意味", text: "前に述べた事実だけを根拠に、後ろの結論が必ず正しいとは言えないことを表します。" }, { label: "例文", text: "値段が高いからといって、必ずしも品質がよいとは限りません。\n一度失敗したからといって、あきらめる必要はありません。" }, { label: "使う場面", text: "思い込みや早い一般化を避け、例外や別の要因があることを説明するときに使います。" }, { label: "注意", text: "後ろには「とは限らない」「わけではない」など、前の内容から当然導かれる結論を否定する表現がよく続きます。" }, { label: "練習", text: "毎日運動している___、健康だとは限らない。" }, { label: "答え", text: "からといって。「毎日運動している」という事実だけでは健康を断定できない、という意味です。" }] },
      { id: "jlpt-n2-grammar-change", level: "N2", category: "grammar", title: "第2章：「につれて」と「に伴って」", summary: "連動して変化する二つの事柄", content: [{ label: "文型", text: "名詞／動詞辞書形 + につれて ／ 名詞 + に伴って" }, { label: "意味", text: "一方の変化とともに、もう一方も変化することを表します。「に伴って」は変化に付随する事柄をやや改まって説明します。" }, { label: "例文", text: "経験を積むにつれて、判断が速くなりました。\n人口の増加に伴って、住宅の需要も高まっています。" }, { label: "使う場面", text: "時間・規模・程度などの変化に連動する別の変化を説明するときに使います。" }, { label: "注意", text: "前後には変化する事柄が入ります。単なる理由・目的を表す表現ではありません。" }, { label: "練習", text: "技術が進歩する___、生活の方法も変わってきた。" }, { label: "答え", text: "につれて。「技術の進歩」と「生活の変化」が連動しています。" }] },
      { id: "jlpt-n2-grammar-basis", level: "N2", category: "grammar", title: "第3章：「に応じて」と「に基づいて」", summary: "条件への対応と判断の根拠", content: [{ label: "文型", text: "名詞 + に応じて + 対応 ／ 名詞 + に基づいて + 判断・行動" }, { label: "意味", text: "「に応じて」は条件や必要に合わせて対応を変えること、「に基づいて」は情報や規則を判断の根拠にすることを表します。" }, { label: "例文", text: "参加者の人数に応じて、部屋を用意します。\n調査結果に基づいて、対策を決めました。" }, { label: "使う場面", text: "状況に合わせて量や方法を調整するなら「に応じて」、資料・データ・規則を根拠にするなら「に基づいて」です。" }, { label: "注意", text: "二つの表現を入れ替えると意味が変わります。後ろが「対応の変化」か「根拠からの判断」かを確認しましょう。" }, { label: "練習", text: "アンケートの結果___、講座の内容を変更しました。" }, { label: "答え", text: "に基づいて。アンケート結果を変更判断の根拠にしています。" }] },
      { id: "jlpt-n2-vocab", level: "N2", category: "vocabulary", title: "抽象的な語彙を整理する", summary: "新聞・説明文でよく使う語", content: ["影響（えいきょう）は、あることが別のことに及ぼす作用です。", "傾向（けいこう）は、物事がある方向へ進みやすい性質です。", "抽象語は、主語・対象・結果を含む短い例文で覚えましょう。"] },
      { id: "jlpt-n2-reading", level: "N2", category: "reading", title: "筆者の主張と具体例を分ける", summary: "例の後にある評価を見つける", content: ["具体例は主張を説明するために使われます。例そのものが筆者の結論とは限りません。", "「つまり」「このことから」などの後に、要点がまとめられることがあります。", "選択肢が筆者の意見なのか、紹介された事実なのか区別します。"] },
      { id: "jlpt-n2-listening", level: "N2", category: "listening", title: "長い説明の要点をメモする", summary: "目的・変更・期限を聞き分ける", content: ["話の目的、変更された点、期限などを短いキーワードで整理します。", "細部をすべて覚えようとせず、質問に関係する情報に集中します。", "最初の案と最終案が異なる場合は、最後に確認された内容を答えます。"] },
      { id: "jlpt-n1-grammar", level: "N1", category: "grammar", title: "第1章：「にもかかわらず」譲歩と逆接", summary: "事実を認めたうえで反対の結果を示す", content: [{ label: "文型", text: "名詞／普通形 + にもかかわらず ／ な形容詞・名詞 + であるにもかかわらず" }, { label: "意味", text: "前に述べた事実があるのに、それから予想される結果とは異なることを示す、改まった逆接表現です。" }, { label: "例文", text: "十分に準備したにもかかわらず、計画は予定どおりに進みませんでした。\n悪天候にもかかわらず、多くの人が参加しました。" }, { label: "使う場面", text: "説明文・報告・論説などで、前提と反対の結果や意外な事実を述べるときに使います。" }, { label: "注意", text: "単なる二つの事実の対比より、「前の事実から考えれば意外だ」という関係があるか確認します。" }, { label: "練習", text: "何度も説明した___、誤解が残ってしまった。" }, { label: "答え", text: "にもかかわらず。説明を重ねたのに誤解が残ったという意外な結果です。" }] },
      { id: "jlpt-n1-grammar-emphasis", level: "N1", category: "grammar", title: "第2章：「にほかならない」と「にすぎない」", summary: "断定の強さと限定を区別する", content: [{ label: "文型", text: "名詞 + にほかならない ／ 名詞・普通形 + にすぎない" }, { label: "意味", text: "「にほかならない」は「まさにそれだ」と強く断定します。「にすぎない」は「それだけだ」と範囲や価値を限定します。" }, { label: "例文", text: "成功の理由は、継続した努力にほかなりません。\nこれは調査の一例にすぎず、全体を代表するとは言えません。" }, { label: "使う場面", text: "理由や本質を強く示すなら「にほかならない」、対象を一部・限定的なものとして述べるなら「にすぎない」です。" }, { label: "注意", text: "どちらも改まった表現ですが、意味は同じではありません。肯定的な断定か、限定・控えめな評価かを見ます。" }, { label: "練習", text: "この結果は、十分な検証のうえで得られた事実___。" }, { label: "答え", text: "にほかなりません。「まさに事実だ」と強く断定しています。" }] },
      { id: "jlpt-n1-grammar-risk", level: "N1", category: "grammar", title: "第3章：「かねない」と「かねる」", summary: "望ましくない可能性と丁寧な拒否", content: [{ label: "文型", text: "動詞ます形（ますを取る）+ かねない ／ 動詞ます形（ますを取る）+ かねる" }, { label: "意味", text: "「かねない」は悪い結果が起こる可能性があること、「かねる」は事情があって実行・受諾が難しいことを表します。" }, { label: "例文", text: "不正確な情報は、利用者の判断を誤らせかねません。\nそのご要望には対応しかねます。" }, { label: "使う場面", text: "注意・懸念を示すなら「かねない」、仕事上の依頼を丁寧に断るなら「かねる」を使います。" }, { label: "注意", text: "「かねない」は否定形に見えますが、望ましくないことが起こり得るという肯定的な可能性を表します。" }, { label: "練習", text: "確認せずに公開すると、誤解を招き___。" }, { label: "答え", text: "かねません。「招きかねません」は誤解を招く可能性があるという意味です。" }] },
      { id: "jlpt-n1-vocab", level: "N1", category: "vocabulary", title: "硬い文章の語彙を文脈で読む", summary: "近い意味の語を丁寧に区別", content: ["「懸念」は心配や気がかり、「遵守」は規則を守ることです。", "難しい語に出会ったら、反対語や言い換え、具体例を探します。", "選択肢のわずかな意味の違いが、文章の主張と合うか確認しましょう。"] },
      { id: "jlpt-n1-reading", level: "N1", category: "reading", title: "筆者の立場と含意を捉える", summary: "明示されていない評価を推測", content: ["筆者の立場は、評価を表す語や譲歩の後に示されることがあります。", "事実、他者の意見、筆者自身の評価を分けて読みます。", "推測問題では、本文から導ける範囲を超えた選択肢を避けます。"] },
      { id: "jlpt-n1-listening", level: "N1", category: "listening", title: "議論の結論と留保を聞く", summary: "主張だけでなく条件も確認", content: ["話者の結論と、その結論に付け加えられる条件・留保を分けます。", "「ただし」「とはいえ」「現時点では」は、主張の範囲を限定します。", "最後の提案が、先に述べた問題への答えになっているか確認しましょう。"] }
    ],
    english: [
      { id: "ielts-foundation-reading", levelGroup: "beginner", category: "reading", title: "Skim, then scan", summary: "Read for the big picture before details", content: ["Skim the title and first sentences to understand each paragraph’s topic.", "Scan for names, dates, quantities, and key nouns when a question asks for a specific fact.", "Use the question wording to guide your search, then confirm the meaning in the full sentence."] },
      { id: "ielts-foundation-listening", levelGroup: "beginner", category: "listening", title: "Listen for signpost words", summary: "Notice when a speaker adds or changes information", content: ["Words such as “first,” “however,” and “finally” show how ideas connect.", "Read the questions before the audio and predict the kind of answer you need.", "Keep listening after a missed detail; the next answer may come immediately."] },
      { id: "ielts-foundation-vocab", levelGroup: "beginner", category: "vocabulary", title: "Learn words in useful pairs", summary: "Build vocabulary with collocations", content: ["A collocation is a group of words that commonly appears together, such as “make a decision.”", "Record a new word with a short example sentence, not as an isolated translation.", "When a passage uses a synonym, compare the meaning rather than looking for identical words."] },
      { id: "ielts-foundation-grammar", levelGroup: "beginner", category: "grammar", title: "Build a clear sentence", summary: "Use a subject, verb, and complete idea", content: ["A basic independent clause needs a subject and a verb: “The figures increased.”", "Check that singular and plural subjects agree with their verbs.", "Use a full stop to separate complete ideas; avoid joining unrelated clauses with commas."] },
      { id: "ielts-foundation-writing", levelGroup: "beginner", category: "writing", title: "Plan an IELTS essay", summary: "Answer the prompt before adding detail", content: ["Underline the topic and instruction words in the question.", "Write a one-sentence position, then plan one main idea for each body paragraph.", "Support each idea with an explanation or example that directly answers the prompt."] },
      { id: "ielts-foundation-speaking", levelGroup: "beginner", category: "speaking", title: "Give a complete speaking answer", summary: "Extend an answer with a reason and example", content: ["Answer the question directly in your first sentence.", "Add one reason, a detail, or a short example to make the answer complete.", "Speak at a steady pace. Clear ideas are more useful than memorized long phrases."] },
      { id: "ielts-intermediate-reading", levelGroup: "intermediate", category: "reading", title: "Match headings to main ideas", summary: "Choose the paragraph’s central purpose", content: ["Read the whole paragraph before choosing a heading.", "Separate the main idea from examples, names, and supporting evidence.", "Cross out headings that describe only one sentence or add an idea the paragraph does not contain."] },
      { id: "ielts-intermediate-listening", levelGroup: "intermediate", category: "listening", title: "Track corrections and alternatives", summary: "Listen for the final agreed detail", content: ["A speaker may mention one option and then correct it: “Tuesday—actually, Wednesday.”", "Pay attention to contrast words such as “but,” “instead,” and “rather than.”", "For form-completion items, check spelling, number, and the required word limit."] },
      { id: "ielts-intermediate-vocab", levelGroup: "intermediate", category: "vocabulary", title: "Recognize paraphrases", summary: "Connect different wording with the same idea", content: ["Questions often paraphrase the passage rather than repeat it word for word.", "Look for relationships: increase/rise, cause/lead to, or a general term followed by an example.", "Do not assume two words are interchangeable in every context; verify the sentence meaning."] },
      { id: "ielts-intermediate-grammar", levelGroup: "intermediate", category: "grammar", title: "Use complex sentences carefully", summary: "Connect ideas with a clear relationship", content: ["Use because for a reason, although for a contrast, and while for simultaneous or contrasting ideas.", "Place a comma after an introductory dependent clause when it comes first.", "Prefer one accurate complex sentence to several clauses joined without clear punctuation."] },
      { id: "ielts-intermediate-writing", levelGroup: "intermediate", category: "writing", title: "Organize Task 2 paragraphs", summary: "One clear point in each body paragraph", content: ["Start with a topic sentence that supports your position.", "Explain the point before adding an example; the example should illustrate, not replace, your reasoning.", "Use linking phrases sparingly and make the relationship between sentences explicit."] },
      { id: "ielts-intermediate-speaking", levelGroup: "intermediate", category: "speaking", title: "Structure a long-turn response", summary: "Keep one main story moving", content: ["Use the cue card to choose a simple beginning, middle, and ending.", "Include concrete details—where, when, who, and why—rather than repeating the prompt.", "If you need a moment, pause briefly and continue naturally instead of restarting repeatedly."] },
      { id: "ielts-advanced-reading", levelGroup: "advanced", category: "reading", title: "Separate evidence from inference", summary: "Choose only what the passage supports", content: ["A statement can sound reasonable yet still go beyond the passage.", "For each option, locate evidence and check whether it supports the whole claim.", "Distinguish “not stated” from “false”: absence of evidence is not always contradiction."] },
      { id: "ielts-advanced-listening", levelGroup: "advanced", category: "listening", title: "Follow a speaker’s changing position", summary: "Notice qualifications and concessions", content: ["Phrases such as “to some extent” and “that said” qualify an earlier claim.", "Track the speaker’s final position, not just the first opinion mentioned.", "In discussions, identify who agrees, who disagrees, and the reason for each view."] },
      { id: "ielts-advanced-vocab", levelGroup: "advanced", category: "vocabulary", title: "Use academic vocabulary precisely", summary: "Choose the right strength and context", content: ["Academic words often differ in how strong or specific they are: suggest is weaker than demonstrate.", "Check whether a word is positive, negative, or neutral in the sentence.", "Use topic vocabulary accurately; a precise common word is better than an incorrect rare word."] },
      { id: "ielts-advanced-grammar", levelGroup: "advanced", category: "grammar", title: "Control cohesion and reference", summary: "Make each pronoun and connector clear", content: ["Check that this, these, it, and they clearly refer to a noun or idea.", "Use connectors to show logic, not simply to make writing sound formal.", "After drafting, read each paragraph and confirm that the ideas progress in a clear order."] },
      { id: "ielts-advanced-writing", levelGroup: "advanced", category: "writing", title: "Build a balanced argument", summary: "Develop a position with relevant support", content: ["Address every part of the task and state a consistent position.", "Develop each main point with a reason and a relevant example or consequence.", "Acknowledge a contrasting view when useful, then explain why your position still holds."] },
      { id: "ielts-advanced-speaking", levelGroup: "advanced", category: "speaking", title: "Handle abstract follow-up questions", summary: "Explain, compare, and qualify ideas", content: ["Begin with a direct answer, then explain the reason behind it.", "Compare situations or groups when the question asks about change or difference.", "Qualify broad claims with phrases such as “in many cases” and give a specific example."] }
    ],
    programming: [
      { id: "technology-foundation-variables", levelGroup: "beginner", category: "technology", title: "Understand variables and data types", summary: "Store the right kind of information", content: [{ label: "What", text: "A variable is a named place for a value. Its type describes what kind of value it holds, such as a number, text, or true/false." }, { label: "Why", text: "Names make values reusable; types help prevent mistakes such as adding a number to a person's name." }, { label: "When", text: "Use a variable when a value needs to be reused, updated, or given a clear meaning in your program." }, { label: "Example", text: "A score changes as a player earns points, but the player's name stays the same.", code: "let score = 0;\nscore = score + 10;\nconst playerName = \"Mina\";" }, { label: "Try it", text: "Create a variable for a temperature and another for a city. Which value should be a number, and which should be text?" }, { label: "Check", text: "Store the temperature as a number (for example, 22) and the city as text (for example, \"Osaka\")." }] },
      { id: "technology-foundation-control-flow", levelGroup: "beginner", category: "technology", title: "Guide a program with conditions and loops", summary: "Choose actions and repeat work safely", content: [{ label: "What", text: "A condition chooses a path; a loop repeats steps while a rule remains true." }, { label: "Why", text: "Control flow lets one program respond differently to different inputs and process a list without duplicated code." }, { label: "When", text: "Use a condition to make a decision and a loop to process a collection. Make the loop's stopping rule explicit." }, { label: "Example", text: "Give free delivery when an order reaches the minimum; otherwise add the delivery charge.", code: "if (orderTotal >= 50) {\n  delivery = 0;\n} else {\n  delivery = 5;\n}" }, { label: "Try it", text: "Change the minimum to 60. What delivery amount should an order of 55 receive?" }, { label: "Check", text: "An order of 55 is below 60, so the else branch runs and delivery is 5." }] },
      { id: "technology-foundation-debugging", levelGroup: "beginner", category: "technology", title: "Debug errors step by step", summary: "Reproduce, inspect, and verify a fix", content: [{ label: "What", text: "Debugging is finding the cause of unexpected behavior and checking that a change fixes it." }, { label: "Why", text: "A repeatable example and evidence help distinguish the real cause from a guess or unrelated symptom." }, { label: "When", text: "Use this process when a program crashes, returns a wrong value, or changes behavior after an edit." }, { label: "Example", text: "If a total is 0 when it should be 3, inspect the input list, the loop, and the value after each addition. A log such as console.log(total) can show where it stops changing." }, { label: "Try it", text: "Write down exact steps that reproduce a bug, then name one value you would inspect first." }, { label: "Check", text: "Start with the smallest steps that reproduce the problem, then inspect the input and the first intermediate value that differs from what you expected." }] },
      { id: "technology-foundation-web", levelGroup: "beginner", category: "technology", title: "See how the web fits together", summary: "Connect browsers, servers, and data", content: [{ label: "What", text: "A browser requests a page or data from a server. HTML structures a page, CSS styles it, and JavaScript adds behavior." }, { label: "Why", text: "Knowing which part does what helps you find the right place to investigate when something goes wrong." }, { label: "When", text: "Use this model when building or troubleshooting a website, form, or web app." }, { label: "Example", text: "A sign-in form is drawn with HTML, styled with CSS, and uses JavaScript to send the entered details to a server. The server responds with success or an error." }, { label: "Try it", text: "If a button looks correct but does nothing when clicked, which part would you inspect first: HTML, CSS, or JavaScript?" }, { label: "Check", text: "Inspect JavaScript first: confirm the button has a click handler and check the browser console for an error." }] },
      { id: "technology-intermediate-functions", levelGroup: "intermediate", category: "technology", title: "Design useful functions", summary: "Give each function a clear purpose", content: [{ label: "What", text: "A function is a named operation that can accept inputs and return a result." }, { label: "Why", text: "Small, focused functions reduce duplication and make behavior easier to test and change." }, { label: "When", text: "Create a function when logic is reused or a task needs a clear, testable boundary." }, { label: "Example", text: "A price calculation can be called for each item instead of repeating the same formula.", code: "function addTax(price, rate) {\n  return price * (1 + rate);\n}\naddTax(20, 0.1); // 22" }, { label: "Try it", text: "What should addTax(50, 0.2) return? Check the formula before calculating." }, { label: "Check", text: "It returns 60: 50 × (1 + 0.2) = 60." }] },
      { id: "technology-intermediate-git", levelGroup: "intermediate", category: "technology", title: "Work confidently with Git", summary: "Track changes in small, reviewable steps", content: [{ label: "What", text: "Git records project changes as history so you can compare versions and work with others." }, { label: "Why", text: "Small, descriptive commits make it easier to review what changed and find or undo a specific change." }, { label: "When", text: "Use Git throughout a project. Create a branch to isolate a feature or fix, and review changes before sharing." }, { label: "Example", text: "A simple change cycle is to inspect files, stage only the intended edit, then commit with a clear message.", code: "git status\ngit add src/example.js\ngit commit -m \"Explain the example behavior\"" }, { label: "Try it", text: "A change includes a bug fix and unrelated formatting. Why might you commit only the fix first?" }, { label: "Check", text: "A focused commit is easier to review, understand, and revert without losing the unrelated formatting work." }] },
      { id: "technology-intermediate-api", levelGroup: "intermediate", category: "technology", title: "Read APIs and JSON data", summary: "Understand requests, responses, and errors", content: [{ label: "What", text: "An API defines how one application requests data or an action from another. JSON is a common format for structured data." }, { label: "Why", text: "Shared request and response rules allow separate systems to exchange information predictably." }, { label: "When", text: "Use an API when an app needs information or a service from another system. Check the response status and validate the returned data." }, { label: "Example", text: "A weather service might return an object with a city and temperature.", code: "{\n  \"city\": \"Osaka\",\n  \"temperatureC\": 18\n}" }, { label: "Try it", text: "If temperatureC is missing from the response, should the interface display 0 or report unavailable data? Why?" }, { label: "Check", text: "Report the value as unavailable (or show a clear error). Substituting 0 would present missing data as a real temperature." }] },
      { id: "technology-intermediate-tests", levelGroup: "intermediate", category: "technology", title: "Test behavior at important boundaries", summary: "Cover normal, empty, and invalid cases", content: [{ label: "What", text: "A test supplies an input and checks whether the software produces the expected result." }, { label: "Why", text: "Tests catch regressions and edge cases that one successful manual run can miss." }, { label: "When", text: "Test important behavior, especially boundaries such as empty input, invalid values, and minimum or maximum limits." }, { label: "Example", text: "For a function that accepts ages from 0 to 120, test 0 and 120 as valid boundaries, and reject -1 and 121." }, { label: "Try it", text: "For a username that must be 3–20 characters, name one normal, one boundary, and one invalid test." }, { label: "Check", text: "For example: \"Mina\" is normal; 3 or 20 characters is a boundary; 2 or 21 characters is invalid." }] },
      { id: "technology-advanced-design", levelGroup: "advanced", category: "technology", title: "Compare software design trade-offs", summary: "Choose a solution that fits its constraints", content: [{ label: "What", text: "Architecture describes the major parts of a system and how they communicate." }, { label: "Why", text: "Every design trades simplicity against needs such as scale, reliability, and ease of maintenance." }, { label: "When", text: "Revisit architecture when requirements or team needs outgrow the current design; avoid adding complexity without a real need." }, { label: "Example", text: "A small club directory may work well as one app and one database. Splitting it into many services adds deployment and monitoring work without clear benefit." }, { label: "Try it", text: "Name one new requirement—such as handling many times more users—that could justify revisiting that simple design." }, { label: "Check", text: "A sustained increase in traffic that one app cannot handle efficiently could justify separating a heavily used component; measure first and compare the added operational cost." }] },
      { id: "technology-advanced-security", levelGroup: "advanced", category: "technology", title: "Build safer input handling", summary: "Validate data at system boundaries", content: [{ label: "What", text: "Validation checks that incoming values have an allowed type, format, and range." }, { label: "Why", text: "Unexpected input can cause failures or be interpreted as instructions. Validation and safe APIs keep data in the intended role." }, { label: "When", text: "Validate data from users, files, and external services at the boundary. Use parameterized queries when accessing a database." }, { label: "Example", text: "Check that an age is an integer in the expected range, and keep a search term separate from the query itself by using a parameterized database API." }, { label: "Try it", text: "A form accepts a date of birth. List two checks you would make before saving it." }, { label: "Check", text: "Check that it is a real calendar date and follows the product's allowed date range (for example, not in the future)." }] },
      { id: "technology-advanced-performance", levelGroup: "advanced", category: "technology", title: "Measure before optimizing", summary: "Find the bottleneck with evidence", content: [{ label: "What", text: "Profiling measures where a program spends time or memory while it runs." }, { label: "Why", text: "Measurements identify the actual bottleneck and let you compare the effect of a change." }, { label: "When", text: "Profile when users experience a slowdown or resource use grows. Record a baseline before optimizing." }, { label: "Example", text: "If a page takes 4 seconds to load, measure network requests and script execution separately before rewriting a component." }, { label: "Try it", text: "What would you measure again after fixing a slow database request to confirm the improvement?" }, { label: "Check", text: "Measure the same request's response time and error rate under a similar workload, then verify the returned data is still correct." }] },
      { id: "technology-advanced-reliability", levelGroup: "advanced", category: "technology", title: "Plan for reliable releases", summary: "Make deployments observable and recoverable", content: [{ label: "What", text: "A release process checks a change, deploys it, and observes how the live system behaves." }, { label: "Why", text: "Automated checks find known problems before release; monitoring and recovery plans limit the impact of new ones." }, { label: "When", text: "Use these practices for every release, especially when a change affects important services or user data." }, { label: "Example", text: "Run tests before deployment, watch error rates after release, and keep the previous working version available for rollback." }, { label: "Try it", text: "A new release doubles the error rate. What evidence should you check, and what recovery action should be ready?" }, { label: "Check", text: "Compare errors and logs with the prior version, identify affected users, and roll back if impact is significant while investigating." }] }
    ]
  };

  return {
    levelOptions,
    bank,
    codingBanks,
    japaneseWordBank,
    japaneseGrammarBank,
    japaneseReadingBank,
    japaneseListeningBank,
    ieltsQuestionBank,
    learningLessons
  };
})();
