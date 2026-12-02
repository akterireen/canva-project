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
      { id: "jlpt-n5-vocab", level: "N5", category: "vocabulary", title: "毎日の基本語彙", summary: "身近な名詞と動詞を組み合わせる", content: [{ label: "語彙", text: "場所：学校（がっこう）、駅（えき）、家（いえ）。動作：行く（いく）、食べる（たべる）、飲む（のむ）。時間：朝（あさ）、毎日（まいにち）。" }, { label: "読み方", text: "単語を声に出し、漢字・かな・意味を一緒に覚えます。「学校へ行く」「水を飲む」のように助詞も含めて練習します。" }, { label: "意味", text: "「行く」は場所への移動、「食べる・飲む」は食事の動作です。場所や時間の語を加えると、文の情報が具体的になります。" }, { label: "例文", text: "毎朝、家で朝ご飯を食べます。それから学校へ行きます。" }, { label: "使い方", text: "行き先には「へ・に」、食べる物には「を」、動作をする場所には「で」を使います。" }, { label: "練習", text: "「毎朝、駅___行きます。」に行き先を表す助詞を入れましょう。" }, { label: "答え", text: "へ（または に）。どちらも行き先を示せます。「駅へ行きます」「駅に行きます」です。" }] },
      { id: "jlpt-n5-reading", level: "N5", category: "reading", title: "短い文から情報を探す", summary: "時間・場所・人の名前に注目", content: [{ label: "読む前", text: "質問を先に読み、「だれ・いつ・どこ・何」のどの情報を探すか決めます。" }, { label: "本文", text: "たろうさんは土曜日に友だちと公園へ行きました。午前中は雨でしたが、午後に晴れたので、二人はサッカーをしました。五時に駅で別れました。" }, { label: "語彙", text: "土曜日（どようび）：Saturday ／ 午前中（ごぜんちゅう）：in the morning ／ 別れる（わかれる）：part ways" }, { label: "読み方", text: "本文から人・曜日・場所・時刻を探し、質問に関係する情報だけを短くメモします。" }, { label: "設問", text: "二人は何時に駅で別れましたか。" }, { label: "答え", text: "五時です。最後の文に「五時に駅で別れました」とあります。" }, { label: "解説", text: "「午前中」は天気の情報で、質問が求める時刻ではありません。質問の「何時」に対応する「五時」を選びます。" }] },
      { id: "jlpt-n5-listening", level: "N5", category: "listening", title: "会話の大切な言葉を聞く", summary: "数字・曜日・予定を聞き取る", content: [{ label: "聞く前", text: "質問を読み、時刻・曜日・場所など、聞き取る情報の種類を予想します。" }, { label: "スクリプト", text: "男：明日、何時に出ますか。女：電車は九時ですが、駅まで歩いて十分かかります。男：では、八時半に家を出ましょう。女：はい、そうしましょう。" }, { label: "聞くポイント", text: "数字が複数出たら、それぞれが何を指すか整理します。九時は電車の時刻、八時半は家を出る時刻です。" }, { label: "メモ", text: "家を出る時刻 → 8:30 ／ 電車の時刻 → 9:00" }, { label: "設問", text: "二人は何時に家を出ますか。" }, { label: "答え", text: "八時半です。二人が最後に決めた出発時刻を選びます。" }, { label: "解説", text: "数字だけで選ばず、「家を出る」と「電車が出る」の違いを聞き分けます。" }] },
      { id: "jlpt-n4-grammar", level: "N4", category: "grammar", title: "第1章：「ながら」で同時の動作", summary: "二つの動作を同時に行う", content: [{ label: "文型", text: "動詞のます形（ますを取る）+ ながら + 主な動作" }, { label: "意味", text: "二つの動作を同時に行うことを表します。後ろの動詞が文の中心となる動作です。" }, { label: "例文", text: "音楽を聞きながら勉強します。\n歩きながらスマートフォンを見ないでください。" }, { label: "使う場面", text: "一人が同じ時間に二つの動作をしていることを説明するときに使います。" }, { label: "注意", text: "ふつう、二つの動作をする人は同じです。別々の人の動作を比べる文には使いません。" }, { label: "練習", text: "コーヒーを飲み___、新聞を読みます。" }, { label: "答え", text: "ながら。「飲みます」から「ます」を取って「飲みながら」にします。" }] },
      { id: "jlpt-n4-grammar-experience", level: "N4", category: "grammar", title: "第2章：「たことがある」経験", summary: "過去に経験したことを話す", content: [{ label: "文型", text: "動詞のた形 + ことがある ／ 経験がない：た形 + ことがない" }, { label: "意味", text: "過去から現在までの経験の有無を表します。特定の一回の出来事より、「経験したことがあるか」を伝えます。" }, { label: "例文", text: "北海道へ行ったことがあります。\n納豆を食べたことがありません。" }, { label: "使う場面", text: "旅行、食事、仕事などについて、これまでに経験したことがあるか話すときに使います。" }, { label: "注意", text: "具体的な過去の時刻を述べる文とは区別します。「去年行ったことがあります」より「去年行きました」が自然です。" }, { label: "練習", text: "富士山に登った経験があります。文を完成させましょう：富士山に登ったことが___。" }, { label: "答え", text: "あります。「たことがあります」で過去の経験を表します。" }] },
      { id: "jlpt-n4-grammar-tara", level: "N4", category: "grammar", title: "第3章：「たら」で条件と次の行動", summary: "「もし〜なら」「〜した後で」を表す", content: [{ label: "文型", text: "動詞のた形 + ら、結果・依頼・提案" }, { label: "意味", text: "条件を表すほか、前の動作が終わった後に次の動作をする順序も表します。" }, { label: "例文", text: "駅に着いたら、電話してください。— 到着した後で電話します。\n時間があったら、映画を見ます。— 時間がある場合に見ます。" }, { label: "使う場面", text: "条件付きの予定や、ある動作の後に続く行動を伝えるときに使います。" }, { label: "注意", text: "「たら」の前が必ず過去の出来事とは限りません。未来の条件にも使えます。" }, { label: "練習", text: "仕事が終わっ___、買い物に行きます。" }, { label: "答え", text: "たら。「終わった後で買い物に行く」という順序を表します。" }] },
      { id: "jlpt-n4-vocab", level: "N4", category: "vocabulary", title: "生活場面の語彙", summary: "移動・予定・依頼の語を整理", content: [{ label: "語彙", text: "予定：約束（やくそく）、来週（らいしゅう）、用事（ようじ）。移動：乗り換える（のりかえる）、間に合う（まにあう）。依頼：申し込む（もうしこむ）、知らせる（しらせる）。" }, { label: "読み方", text: "動詞は活用した形でも読めるようにします。「乗り換える→乗り換えます」「申し込む→申し込みました」。" }, { label: "意味", text: "「約束」は人と決めた予定、「用事」はしなければならないこと、「申し込む」は参加や利用を正式に依頼することです。" }, { label: "例文", text: "来週の約束に間に合うように、電車を調べておきます。講座に申し込んだら、先生に知らせます。" }, { label: "使い方", text: "「約束をする」「時間に間に合う」「講座に申し込む」のように、助詞とよく使う語の組を覚えます。" }, { label: "練習", text: "「電車に遅れず、予定時刻までに着く」に合う語を「乗り換える・間に合う」から選びましょう。" }, { label: "答え", text: "間に合う。例：「電車に間に合いました」。予定の時刻に遅れず到着する意味です。" }] },
      { id: "jlpt-n4-reading", level: "N4", category: "reading", title: "案内文の条件を読み取る", summary: "曜日・時間・例外を確認", content: [{ label: "読む前", text: "質問の条件を丸で囲み、曜日・時間・対象者など、答えに必要な項目を確認します。" }, { label: "本文", text: "スポーツセンターは火曜日から日曜日まで利用できます。平日は午前九時から午後八時まで、日曜日は午後五時に閉館します。小学生は保護者と一緒に利用してください。月曜日は休館です。" }, { label: "語彙", text: "平日（へいじつ）：weekdays ／ 閉館（へいかん）：closing ／ 保護者（ほごしゃ）：guardian" }, { label: "読み方", text: "通常の営業時間と、曜日・利用者による条件を別々に整理します。「ただし」「〜の場合」は例外の合図です。" }, { label: "設問", text: "日曜日に利用する場合、何時までに入館すればよいですか。" }, { label: "答え", text: "午後五時までです。日曜日の閉館時刻が午後五時と書かれています。" }, { label: "解説", text: "平日の午後八時ではなく、質問にある日曜日の条件を本文と照合します。" }] },
      { id: "jlpt-n4-listening", level: "N4", category: "listening", title: "予定変更を聞き取る", summary: "変更前と変更後を区別", content: [{ label: "聞く前", text: "会話の目的を予想し、変更されそうな情報（時刻・場所・参加者）を確認します。" }, { label: "スクリプト", text: "女：土曜日の映画は二時からでしたね。男：映画館の都合で三時に変わったそうです。女：では、駅に二時半に集合しましょう。男：分かりました。映画館ではなく駅ですね。" }, { label: "聞くポイント", text: "「変わった」「では」などの後を注意して聞き、変更後の時刻と集合場所を別々に記録します。" }, { label: "メモ", text: "映画：午後三時 ／ 集合：駅に午後二時半" }, { label: "設問", text: "二人はどこで何時に会いますか。" }, { label: "答え", text: "駅で午後二時半です。最後に確認した集合場所と時刻を答えます。" }, { label: "解説", text: "映画の開始時刻は三時ですが、会う時刻は二時半です。質問が求める情報を取り違えないようにします。" }] },
      { id: "jlpt-n3-grammar", level: "N3", category: "grammar", title: "第1章：逆接の「のに」と「ながら」", summary: "対照と同時動作を区別する", content: [{ label: "文型", text: "普通形 + のに + 予想と異なる結果 ／ 動詞ます形（ますを取る）+ ながら + 主な動作" }, { label: "意味", text: "「のに」は期待と違う結果を示します。「ながら」は同じ人が二つの動作を同時に行うことを示します。" }, { label: "例文", text: "薬を飲んだのに、熱が下がりません。\n音楽を聞きながら、料理をします。" }, { label: "使う場面", text: "事実に反する意外な結果を述べるなら「のに」、同時に行う動作を述べるなら「ながら」を使います。" }, { label: "注意", text: "「ながら」は逆接にもなります（知っていながら言わなかった）。意味は文脈と動詞の形で判断します。" }, { label: "練習", text: "毎日練習した___、試合に負けてしまった。" }, { label: "答え", text: "のに。練習したことから期待される結果と、負けた結果が対照的です。" }] },
      { id: "jlpt-n3-grammar-hearsay", level: "N3", category: "grammar", title: "第2章：「そうだ」見た目と伝聞", summary: "様態と人から聞いた情報を区別する", content: [{ label: "文型", text: "様態：動詞ます形（ますを取る）+ そうだ ／ 伝聞：普通形 + そうだ" }, { label: "意味", text: "様態の「そうだ」は見た目から判断した様子、伝聞の「そうだ」は他から聞いた情報を表します。" }, { label: "例文", text: "雨が降りそうです。— 空の様子から判断しています。\n天気予報によると、明日は雨が降るそうです。— 情報源から聞きました。" }, { label: "使う場面", text: "自分の目で見た様子を伝えるときと、ニュース・人・資料から得た情報を伝えるときに使い分けます。" }, { label: "注意", text: "伝聞の「そうだ」は「降るそうだ」のように普通形につなぎ、様態は動詞のます形から「ます」を取ってつなぎます。" }, { label: "練習", text: "ニュースで聞きました。来週、新しい駅ができる___です。" }, { label: "答え", text: "そう。「できるそうです」は聞いた情報を伝える形です。" }] },
      { id: "jlpt-n3-grammar-purpose", level: "N3", category: "grammar", title: "第3章：「ように」と「ために」目的の表現", summary: "目的・到達したい状態を表す", content: [{ label: "文型", text: "動詞辞書形・ない形 + ように ／ 意志動詞辞書形 + ために" }, { label: "意味", text: "「ために」は目的をはっきり述べます。「ように」は能力・状態の変化や、実現を目指す状態を表すことが多いです。" }, { label: "例文", text: "試験に合格するために、毎日勉強します。\n漢字が読めるように、毎日練習します。\n忘れないように、予定をメモします。" }, { label: "使う場面", text: "自分の意志で行う具体的な目的なら「ために」、能力や状態の実現・維持を目指すときは「ように」がよく使われます。" }, { label: "注意", text: "前に可能形・ない形が来る場合は「ように」が自然です。「読めるために」ではなく「読めるように」とします。" }, { label: "練習", text: "日本語で話せる___、毎日会話を練習しています。" }, { label: "答え", text: "ように。可能形「話せる」が示す能力の実現を目指しています。" }] },
      { id: "jlpt-n3-vocab", level: "N3", category: "vocabulary", title: "似た意味の語を文脈で選ぶ", summary: "単語の使われる場面を確認", content: [{ label: "語彙", text: "確認（かくにん）、判断（はんだん）、原因（げんいん）、結果（けっか）、影響（えいきょう）、傾向（けいこう）。" }, { label: "読み方", text: "語を単独で覚えるだけでなく、「原因を確認する」「結果を判断する」「影響を受ける」の組で練習します。" }, { label: "意味", text: "「確認」は正しいか調べること、「判断」は状況をもとに決めることです。「原因」は物事が起きた理由、「結果」はその後に生じたことです。" }, { label: "例文", text: "資料を確認して原因を調べ、調査結果から今後の傾向を判断します。" }, { label: "使い方", text: "空欄の前後にある動詞や助詞を見ます。「影響を受ける」「影響を与える」のような組も覚えます。" }, { label: "練習", text: "「資料が正しいか調べる」に最も合う語を「確認・判断」から選びましょう。" }, { label: "答え", text: "確認。正確さを調べる行為です。調べた情報をもとに結論を出す場合は「判断」を使います。" }] },
      { id: "jlpt-n3-reading", level: "N3", category: "reading", title: "理由と結論をつなげて読む", summary: "接続表現が示す論理を追う", content: [{ label: "読む前", text: "設問が筆者の主張・理由・具体例のどれを尋ねているか確かめます。" }, { label: "本文", text: "市では図書館の開館時間を延ばしました。その結果、仕事の後に利用する人が増えました。一方、夜間の利用者は少ない地域もあります。そのため、市は地域ごとの利用状況を調べてから、次の運営方法を決める予定です。" }, { label: "語彙", text: "開館（かいかん）：opening ／ 夜間（やかん）：at night ／ 運営（うんえい）：operation" }, { label: "読み方", text: "「その結果」は結果、「一方」は対比、「そのため」は理由から導く結論を示す合図です。" }, { label: "設問", text: "市は次に何をする予定ですか。" }, { label: "答え", text: "地域ごとの利用状況を調べてから、運営方法を決めます。" }, { label: "解説", text: "開館時間をさらに延長すると決めたわけではありません。本文の最後の結論を正確に読み取ります。" }] },
      { id: "jlpt-n3-listening", level: "N3", category: "listening", title: "会話から次の行動を予測する", summary: "困りごとと解決策を聞く", content: [{ label: "聞く前", text: "問題・理由・提案・最終決定の四つをメモする準備をします。" }, { label: "スクリプト", text: "女：発表資料の印刷が間に合いそうにありません。男：印刷は明日の朝にして、今夜は画面で内容を確認しませんか。女：そうしましょう。では、私は数字を確認するので、あなたは誤字を見てください。" }, { label: "聞くポイント", text: "最初の問題だけでなく、二人が合意した次の行動と担当を聞き取ります。" }, { label: "メモ", text: "今夜：画面で内容を確認 ／ 女：数字 ／ 男：誤字 ／ 明朝：印刷" }, { label: "設問", text: "男の人は次に何をしますか。" }, { label: "答え", text: "資料の誤字を確認します。最後に役割分担が決まっています。" }, { label: "解説", text: "印刷を今すぐ行うのではなく、明日の朝に延期しました。会話の最後に合意した計画を選びます。" }] },
      { id: "jlpt-n2-grammar", level: "N2", category: "grammar", title: "第1章：「からといって」必ずしもそうとは限らない", summary: "一つの理由だけで結論を決めない", content: [{ label: "文型", text: "普通形 + からといって + 必ずしも／とは限らない・わけではない" }, { label: "意味", text: "前に述べた事実だけを根拠に、後ろの結論が必ず正しいとは言えないことを表します。" }, { label: "例文", text: "値段が高いからといって、必ずしも品質がよいとは限りません。\n一度失敗したからといって、あきらめる必要はありません。" }, { label: "使う場面", text: "思い込みや早い一般化を避け、例外や別の要因があることを説明するときに使います。" }, { label: "注意", text: "後ろには「とは限らない」「わけではない」など、前の内容から当然導かれる結論を否定する表現がよく続きます。" }, { label: "練習", text: "毎日運動している___、健康だとは限らない。" }, { label: "答え", text: "からといって。「毎日運動している」という事実だけでは健康を断定できない、という意味です。" }] },
      { id: "jlpt-n2-grammar-change", level: "N2", category: "grammar", title: "第2章：「につれて」と「に伴って」", summary: "連動して変化する二つの事柄", content: [{ label: "文型", text: "名詞／動詞辞書形 + につれて ／ 名詞 + に伴って" }, { label: "意味", text: "一方の変化とともに、もう一方も変化することを表します。「に伴って」は変化に付随する事柄をやや改まって説明します。" }, { label: "例文", text: "経験を積むにつれて、判断が速くなりました。\n人口の増加に伴って、住宅の需要も高まっています。" }, { label: "使う場面", text: "時間・規模・程度などの変化に連動する別の変化を説明するときに使います。" }, { label: "注意", text: "前後には変化する事柄が入ります。単なる理由・目的を表す表現ではありません。" }, { label: "練習", text: "技術が進歩する___、生活の方法も変わってきた。" }, { label: "答え", text: "につれて。「技術の進歩」と「生活の変化」が連動しています。" }] },
      { id: "jlpt-n2-grammar-basis", level: "N2", category: "grammar", title: "第3章：「に応じて」と「に基づいて」", summary: "条件への対応と判断の根拠", content: [{ label: "文型", text: "名詞 + に応じて + 対応 ／ 名詞 + に基づいて + 判断・行動" }, { label: "意味", text: "「に応じて」は条件や必要に合わせて対応を変えること、「に基づいて」は情報や規則を判断の根拠にすることを表します。" }, { label: "例文", text: "参加者の人数に応じて、部屋を用意します。\n調査結果に基づいて、対策を決めました。" }, { label: "使う場面", text: "状況に合わせて量や方法を調整するなら「に応じて」、資料・データ・規則を根拠にするなら「に基づいて」です。" }, { label: "注意", text: "二つの表現を入れ替えると意味が変わります。後ろが「対応の変化」か「根拠からの判断」かを確認しましょう。" }, { label: "練習", text: "アンケートの結果___、講座の内容を変更しました。" }, { label: "答え", text: "に基づいて。アンケート結果を変更判断の根拠にしています。" }] },
      { id: "jlpt-n2-vocab", level: "N2", category: "vocabulary", title: "抽象的な語彙を整理する", summary: "新聞・説明文でよく使う語", content: [{ label: "語彙", text: "影響（えいきょう）、傾向（けいこう）、課題（かだい）、対策（たいさく）、基準（きじゅん）、維持（いじ）。" }, { label: "読み方", text: "「傾向が見られる」「影響を及ぼす」「基準を設ける」「対策を講じる」のような自然な組み合わせで覚えます。" }, { label: "意味", text: "「影響」は別の物事に及ぼす作用、「傾向」は一定の方向に進みやすい性質、「課題」は対応や解決が必要なテーマです。" }, { label: "例文", text: "人口の変化が地域の交通に影響し、利用者の減少という傾向が見られます。" }, { label: "使い方", text: "抽象語は、何が原因で何に影響するか、どの傾向を示すかを文全体から読みます。" }, { label: "練習", text: "「物事がある方向に進みやすい性質」を表す語を選びましょう：影響・傾向・基準。" }, { label: "答え", text: "傾向。物事が一定の方向や状態に進みやすい様子を指します。" }] },
      { id: "jlpt-n2-reading", level: "N2", category: "reading", title: "筆者の主張と具体例を分ける", summary: "例の後にある評価を見つける", content: [{ label: "読む前", text: "設問の主語が「筆者」か「紹介された人・事例」かを確認します。" }, { label: "本文", text: "ある町では、空き店舗を学習スペースとして活用したところ、学生の利用が増えた。これは地域施設の再利用が有効である一例だ。ただし、利用者の年齢や交通手段は地域によって異なる。したがって、同じ方法を導入する前に、住民の需要を調べる必要がある。" }, { label: "語彙", text: "空き店舗（あきてんぽ）：vacant shop ／ 活用（かつよう）：use effectively ／ 需要（じゅよう）：demand" }, { label: "読み方", text: "具体例を見つけたら、その後の「ただし」「したがって」を読み、筆者の評価と結論を区別します。" }, { label: "設問", text: "筆者が同じ方法を別の地域で始める前に必要だと考えていることは何ですか。" }, { label: "答え", text: "その地域の住民の需要を調べることです。" }, { label: "解説", text: "町で成功した事例は証拠の一つです。筆者はすべての地域にそのまま当てはまるとは述べていません。" }] },
      { id: "jlpt-n2-listening", level: "N2", category: "listening", title: "長い説明の要点をメモする", summary: "目的・変更・期限を聞き分ける", content: [{ label: "聞く前", text: "質問を見て、目的・変更点・期限など、答えに必要な情報を予想します。" }, { label: "スクリプト", text: "来月の研修は当初、金曜日に予定していましたが、講師の都合で木曜日に変更します。会場は同じです。資料は水曜日までに共有してください。参加者への案内は、資料の最終確認後に事務局から送ります。" }, { label: "聞くポイント", text: "変更された情報と、変更されていない情報を分け、日付と作業を一緒にメモします。" }, { label: "メモ", text: "研修：木曜日に変更 ／ 会場：同じ ／ 資料：水曜日まで ／ 案内：最終確認後" }, { label: "設問", text: "資料をいつまでに共有しますか。" }, { label: "答え", text: "水曜日までです。研修の日程ではなく、資料の期限に注目します。" }, { label: "解説", text: "長い説明では、日付だけでなく何の期限なのかを結び付けます。" }] },
      { id: "jlpt-n1-grammar", level: "N1", category: "grammar", title: "第1章：「にもかかわらず」譲歩と逆接", summary: "事実を認めたうえで反対の結果を示す", content: [{ label: "文型", text: "名詞／普通形 + にもかかわらず ／ な形容詞・名詞 + であるにもかかわらず" }, { label: "意味", text: "前に述べた事実があるのに、それから予想される結果とは異なることを示す、改まった逆接表現です。" }, { label: "例文", text: "十分に準備したにもかかわらず、計画は予定どおりに進みませんでした。\n悪天候にもかかわらず、多くの人が参加しました。" }, { label: "使う場面", text: "説明文・報告・論説などで、前提と反対の結果や意外な事実を述べるときに使います。" }, { label: "注意", text: "単なる二つの事実の対比より、「前の事実から考えれば意外だ」という関係があるか確認します。" }, { label: "練習", text: "何度も説明した___、誤解が残ってしまった。" }, { label: "答え", text: "にもかかわらず。説明を重ねたのに誤解が残ったという意外な結果です。" }] },
      { id: "jlpt-n1-grammar-emphasis", level: "N1", category: "grammar", title: "第2章：「にほかならない」と「にすぎない」", summary: "断定の強さと限定を区別する", content: [{ label: "文型", text: "名詞 + にほかならない ／ 名詞・普通形 + にすぎない" }, { label: "意味", text: "「にほかならない」は「まさにそれだ」と強く断定します。「にすぎない」は「それだけだ」と範囲や価値を限定します。" }, { label: "例文", text: "成功の理由は、継続した努力にほかなりません。\nこれは調査の一例にすぎず、全体を代表するとは言えません。" }, { label: "使う場面", text: "理由や本質を強く示すなら「にほかならない」、対象を一部・限定的なものとして述べるなら「にすぎない」です。" }, { label: "注意", text: "どちらも改まった表現ですが、意味は同じではありません。肯定的な断定か、限定・控えめな評価かを見ます。" }, { label: "練習", text: "この結果は、十分な検証のうえで得られた事実___。" }, { label: "答え", text: "にほかなりません。「まさに事実だ」と強く断定しています。" }] },
      { id: "jlpt-n1-grammar-risk", level: "N1", category: "grammar", title: "第3章：「かねない」と「かねる」", summary: "望ましくない可能性と丁寧な拒否", content: [{ label: "文型", text: "動詞ます形（ますを取る）+ かねない ／ 動詞ます形（ますを取る）+ かねる" }, { label: "意味", text: "「かねない」は悪い結果が起こる可能性があること、「かねる」は事情があって実行・受諾が難しいことを表します。" }, { label: "例文", text: "不正確な情報は、利用者の判断を誤らせかねません。\nそのご要望には対応しかねます。" }, { label: "使う場面", text: "注意・懸念を示すなら「かねない」、仕事上の依頼を丁寧に断るなら「かねる」を使います。" }, { label: "注意", text: "「かねない」は否定形に見えますが、望ましくないことが起こり得るという肯定的な可能性を表します。" }, { label: "練習", text: "確認せずに公開すると、誤解を招き___。" }, { label: "答え", text: "かねません。「招きかねません」は誤解を招く可能性があるという意味です。" }] },
      { id: "jlpt-n1-vocab", level: "N1", category: "vocabulary", title: "硬い文章の語彙を文脈で読む", summary: "近い意味の語を丁寧に区別", content: [{ label: "語彙", text: "懸念（けねん）、遵守（じゅんしゅ）、妥当（だとう）、顕著（けんちょ）、一貫（いっかん）、打開（だかい）。" }, { label: "読み方", text: "「懸念を示す」「規則を遵守する」「妥当な判断」「状況を打開する」のような語の組で覚えます。" }, { label: "意味", text: "「懸念」は心配、「遵守」は規則を守ること、「妥当」は根拠に照らして適切であること、「顕著」は目立って明らかなことです。" }, { label: "例文", text: "顕著な変化が確認されましたが、評価の妥当性には懸念が残ります。" }, { label: "使い方", text: "評価を表す語が筆者の立場を示していないか、根拠と結論の関係を確認します。" }, { label: "練習", text: "「規則や約束を守る」に合う語を選びましょう：遵守・懸念・打開。" }, { label: "答え", text: "遵守。決まりや約束に従い、それを守ることです。" }] },
      { id: "jlpt-n1-reading", level: "N1", category: "reading", title: "筆者の立場と含意を捉える", summary: "明示されていない評価を推測", content: [{ label: "読む前", text: "設問が事実・筆者の評価・本文から推測できることのどれを求めるかを見分けます。" }, { label: "本文", text: "新しい評価制度は、成果を可視化する点では有用である。しかし、数値化しやすい業務だけを重視すれば、長期的な支援や協働の価値が見落とされかねない。制度の改善には、測定の精度だけでなく、何を成果とみなすかについての合意が欠かせない。" }, { label: "語彙", text: "可視化（かしか）：making visible ／ 協働（きょうどう）：collaboration ／ 欠かせない（かかせない）：essential" }, { label: "読み方", text: "「しかし」の前後で筆者の立場がどう変わるかを確認し、最後の文から主張の条件を読み取ります。" }, { label: "設問", text: "筆者が評価制度の改善に必要だと考えていることは何ですか。" }, { label: "答え", text: "測定の精度に加え、何を成果と考えるかについて関係者が合意することです。" }, { label: "解説", text: "筆者は数値化そのものに反対しているのではなく、数値に表れにくい協働なども評価対象に含める必要があると述べています。" }] },
      { id: "jlpt-n1-listening", level: "N1", category: "listening", title: "議論の結論と留保を聞く", summary: "主張だけでなく条件も確認", content: [{ label: "聞く前", text: "結論だけでなく、話者が付ける条件や例外にも注意する準備をします。" }, { label: "スクリプト", text: "委員：試験運用では申請時間が短縮されました。全体への導入を進めるべきでしょうか。専門家：効果は認められますが、試験期間が短く、利用者も限られていました。現時点で一斉に導入するのではなく、異なる地域で検証を続け、その結果を踏まえて段階的に判断するのが妥当です。" }, { label: "聞くポイント", text: "成果、留保の理由、話者が最終的に提案する行動を順番に整理します。" }, { label: "メモ", text: "成果：申請時間が短縮 ／ 留保：期間・利用者が限定 ／ 提案：複数地域で検証後、段階導入" }, { label: "設問", text: "専門家は全体への導入について、どう考えていますか。" }, { label: "答え", text: "すぐ一斉導入せず、追加検証の結果を踏まえて段階的に判断すべきだと考えています。" }, { label: "解説", text: "効果を認める発言だけで結論を決めず、「ただし」に続く制約と最後の提案まで聞きます。" }] }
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

  const makeJapaneseUnit = (level, category, slug, title, summary, sections) => ({
    id: `jlpt-${level.toLowerCase()}-${category}-${slug}`,
    level,
    category,
    title,
    summary,
    content: sections.map(([label, text]) => ({ label, text }))
  });
  const grammarCourse = [
    ["N5", "adjectives", "第4章：指示語と形容詞", "物・場所・人を指し、名詞の特徴を説明する", [
      ["文型", "これ／それ／あれ + は名詞です ／ この + 名詞 ／ い形容詞 + 名詞 ／ な形容詞 + な + 名詞"],
      ["意味", "「これ・それ・あれ」は物を指し、「この・その・あの」は後ろの名詞を修飾します。い形容詞はそのまま、な形容詞は名詞の前で「な」を使います。"],
      ["例文", "これは新しいかばんです。その店は静かです。あの人は親切な先生です。"],
      ["使う場面", "物を紹介する、場所や人の性質を説明する、近い・遠い物を区別するときに使います。"],
      ["注意", "「きれい」「ゆうめい」は「い」で終わっても、な形容詞です。「きれいな町」のようにします。"],
      ["練習", "「便利」を使って「この道は___です」と「___道」を完成させましょう。"],
      ["答え", "便利、この道は便利です／便利な道。述語では「便利です」、名詞の前では「便利な」です。"]
    ]],
    ["N5", "existence-time", "第5章：存在・場所・時間・数", "物や人の場所、時刻、数を伝える", [
      ["文型", "場所 + に + あります／います ／ 場所 + で + 動作 ／ 時刻 + に ／ 数 + 助数詞"],
      ["意味", "「あります」は物、「います」は人や動物の存在を表します。「に」は存在場所や時刻、「で」は動作の場所です。"],
      ["例文", "机の上に本があります。公園で子どもが遊びます。七時に起きます。本を三冊買いました。"],
      ["使う場面", "場所を説明する、毎日の予定を話す、買い物や人数などを数えるときに使います。"],
      ["注意", "存在する場所は「に」、行動する場所は「で」です。助数詞は物の種類によって変わります。"],
      ["練習", "「図書館___勉強し、図書館___先生がいます。」に助詞を入れましょう。"],
      ["答え", "で、に。「勉強する」場所は「で」、「先生がいる」場所は「に」です。"]
    ]],
    ["N5", "te-forms", "第6章：て形で頼む・許可する", "動作をつなぎ、依頼や許可を表す", [
      ["文型", "動詞て形 + ください ／ 動詞て形 + もいいです ／ 動詞て形 + はいけません"],
      ["意味", "「てください」は依頼、「てもいいです」は許可、「てはいけません」は禁止を表します。"],
      ["例文", "ここに名前を書いてください。窓を開けてもいいです。ここで写真を撮ってはいけません。"],
      ["使う場面", "教室・店・公共施設での案内、相手への依頼、行動の許可や禁止を伝えるときに使います。"],
      ["注意", "て形は動詞ごとに作り方が異なります。「書く→書いて」「飲む→飲んで」「する→して」です。"],
      ["練習", "「ドアを閉める」を使って、丁寧な依頼文を作りましょう。"],
      ["答え", "ドアを閉めてください。「閉める」のて形「閉めて」に「ください」を続けます。"]
    ]],
    ["N5", "wants-comparison", "第7章：希望・誘い・比べ方", "したいこと、誘い、二つの物の違いを話す", [
      ["文型", "動詞ます形（ますを取る）+ たい ／ 名詞 + がほしい ／ 〜ましょう ／ AよりBのほうが"],
      ["意味", "「たい」は自分の希望、「ほしい」は欲しい物、「ましょう」は誘いや提案を表します。"],
      ["例文", "日本へ行きたいです。新しい辞書がほしいです。一緒に昼ご飯を食べましょう。電車よりバスのほうが安いです。"],
      ["使う場面", "希望を伝える、友達を誘う、二つの選択肢を比べるときに使います。"],
      ["注意", "「たい」は自分の希望に使うのが基本です。他人の希望を尋ねるときは「何をしたいですか」のように質問にします。"],
      ["練習", "「コーヒー」と「お茶」を使って、お茶を選ぶ比較文を作りましょう。"],
      ["答え", "コーヒーよりお茶のほうが好きです。「より」で比較の基準を示します。"]
    ]],
    ["N5", "reasons-sequence", "第8章：理由と時間の順序", "理由を説明し、出来事の順番を表す", [
      ["文型", "文 + から ／ 動詞て形 + から ／ 辞書形・た形 + 前に ／ た形 + 後で ／ 〜とき"],
      ["意味", "「から」は理由、「てから」は動作の順序、「前に・後で」は時間の前後、「とき」は出来事の時点を示します。"],
      ["例文", "雨ですから、出かけません。宿題をしてから、テレビを見ます。寝る前に歯を磨きます。"],
      ["使う場面", "理由を伝える、日課を順に説明する、ある出来事の前後に何をするか話すときに使います。"],
      ["注意", "「てから」は順番をはっきり示します。「後で」は名詞にもつながり、「授業の後で」のように使えます。"],
      ["練習", "「朝ご飯を食べる」「学校へ行く」を順番につないでください。"],
      ["答え", "朝ご飯を食べてから、学校へ行きます。「てから」で先にする動作を示します。"]
    ]],
    ["N4", "plain-forms", "第4章：普通形と文の中の引用", "普通形を会話・引用・名詞修飾に使う", [
      ["文型", "普通形 + と思います ／ 普通形 + と言いました ／ 普通形 + 名詞"],
      ["意味", "普通形は会話や文中で使う基本形です。「と思います」は考え、「と言いました」は発言を伝えます。"],
      ["例文", "明日は雨が降ると思います。先生は試験があると言いました。昨日買った本を読みました。"],
      ["使う場面", "意見や情報を伝える、発言を引用する、どの人・物かを名詞の前で説明するときに使います。"],
      ["注意", "名詞・な形容詞の普通形では「だ」が必要になる形と、引用の前で「だ」を省く形があります。「学生だと思います」「学生だと言いました」。"],
      ["練習", "「田中さんは来ます」を「来ると思います」を使って伝えましょう。"],
      ["答え", "田中さんは来ると思います。引用される内容を普通形にします。"]
    ]],
    ["N4", "conditionals", "第5章：条件の「と・ば・たら・なら」", "条件の種類と後ろに続く文を選ぶ", [
      ["文型", "辞書形 + と ／ 仮定形 + ば ／ た形 + ら ／ 名詞・普通形 + なら"],
      ["意味", "「と」は自然な結果や決まった手順、「ば」は一般的な条件、「たら」は仮定や完了後、「なら」は相手の話題を受けた提案によく使います。"],
      ["例文", "春になると、花が咲きます。時間があれば、手伝います。駅に着いたら電話してください。京都へ行くなら、秋がいいです。"],
      ["使う場面", "条件に応じた結果・提案・依頼を伝えるときに、何を強調するかで形を選びます。"],
      ["注意", "「と」の後ろには命令や依頼を置きにくいです。「着いたら電話してください」のように「たら」を使います。"],
      ["練習", "「時間がある」を条件に「一緒に昼食を食べませんか」と誘いましょう。"],
      ["答え", "時間があったら、一緒に昼食を食べませんか。「たら」は誘いの前にも使えます。"]
    ]],
    ["N4", "potential-pairs", "第6章：可能形と自動詞・他動詞", "できることと、動作を起こす側を区別する", [
      ["文型", "五段動詞：え段 + る ／ 一段動詞：られる ／ 自動詞 + が ／ 他動詞 + を"],
      ["意味", "可能形は能力や可能性を表します。自動詞は物の変化・状態、他動詞は人が何かに働きかける動作を表します。"],
      ["例文", "漢字が読めます。ドアが開きました。係の人がドアを開けました。"],
      ["使う場面", "できることを説明する、物の状態変化と人の操作を区別するときに使います。"],
      ["注意", "可能形では対象に「が」を使うことが多いです。「開く」と「開ける」のような組は、主語と目的語にも注意します。"],
      ["練習", "「窓が自然に開いた」と「私が窓を開けた」を区別して書きましょう。"],
      ["答え", "窓が開きました。／私が窓を開けました。前者は状態変化、後者は人が行う動作です。"]
    ]],
    ["N4", "decision-change", "第7章：決定・変化・目的", "自分の決定と自然な変化を説明する", [
      ["文型", "辞書形 + ことにする ／ ことになる ／ ようになる ／ ようにする"],
      ["意味", "「ことにする」は自分の決定、「ことになる」は外部の事情による決定、「ようになる」は変化、「ようにする」は意識的な努力を表します。"],
      ["例文", "毎朝歩くことにしました。来月転勤することになりました。漢字が読めるようになりました。遅れないようにしています。"],
      ["使う場面", "決めた習慣、組織で決まった予定、能力の変化、続けている努力を説明するときに使います。"],
      ["注意", "誰が決めたかで「ことにする」と「ことになる」を区別します。「ようになる」は変化の結果に焦点があります。"],
      ["練習", "「健康のため、毎日歩くと自分で決めた」を「ことにする」で表しましょう。"],
      ["答え", "健康のため、毎日歩くことにしました。話し手自身の決定なので「ことにする」です。"]
    ]],
    ["N4", "auxiliary-forms", "第8章：試み・準備・完了", "行動を試す、準備する、終わらせる", [
      ["文型", "て形 + みる ／ て形 + おく ／ て形 + しまう"],
      ["意味", "「てみる」は試行、「ておく」は準備や状態の維持、「てしまう」は完了や残念な結果を表します。"],
      ["例文", "この料理を食べてみます。旅行の前に切符を買っておきます。財布を忘れてしまいました。"],
      ["使う場面", "初めての経験をする、後で困らないように用意する、完了したことや失敗を伝えるときに使います。"],
      ["注意", "「てしまう」は文脈によって単なる完了にも、残念な気持ちにもなります。話し手の評価を文脈から判断します。"],
      ["練習", "明日の会議のために資料を準備することを「ておく」で表しましょう。"],
      ["答え", "明日の会議のために資料を準備しておきます。「ておく」は事前の準備を表します。"]
    ]],
    ["N3", "appearance-hearsay", "第4章：様子・推量・伝聞", "見た様子と聞いた情報を区別する", [
      ["文型", "ます形の語幹 + そうだ ／ 普通形 + そうだ ／ 普通形 + らしい・ようだ・みたいだ"],
      ["意味", "語幹 + 「そうだ」は見た目の様子、普通形 + 「そうだ」は伝聞です。「らしい・ようだ・みたいだ」は根拠や確かさの異なる推量を表します。"],
      ["例文", "雨が降りそうです。予報では雨が降るそうです。外がぬれているので、雨が降ったらしいです。"],
      ["使う場面", "観察した印象、他人から得た情報、状況からの推測を報告するときに使い分けます。"],
      ["注意", "「おいしそう」は見た目、「おいしいそうだ」は聞いた情報です。形と情報源を確認します。"],
      ["練習", "「天気予報で聞いた。明日は雪が降る」を伝聞の「そうだ」で表しましょう。"],
      ["答え", "天気予報によると、明日は雪が降るそうです。普通形に「そうだ」を付けます。"]
    ]],
    ["N3", "judgement", "第5章：当然・不可能・部分否定", "根拠のある判断と限定的な否定を表す", [
      ["文型", "普通形 + はずだ ／ に違いない ／ わけだ ／ わけではない"],
      ["意味", "「はずだ」は根拠のある予想、「に違いない」は強い確信、「わけだ」は納得できる結論、「わけではない」は全面否定ではないことを示します。"],
      ["例文", "地図では近いので、もう着くはずです。電気がついているから、誰かいるに違いありません。嫌いなわけではありません。"],
      ["使う場面", "情報から予測する、理由をもとに判断する、誤解されそうな評価を限定するときに使います。"],
      ["注意", "「わけではない」は「まったく違う」と同じではありません。一部は認めながら、全体への一般化を否定します。"],
      ["練習", "「高い物が全部よいとは言えない」を「わけではない」で表しましょう。"],
      ["答え", "高い物が必ずよいというわけではありません。値段だけで品質を決められないという部分否定です。"]
    ]],
    ["N3", "relation-particles", "第6章：対象・立場・根拠を示す表現", "話題や観点と、原因・手段を明確にする", [
      ["文型", "名詞 + について／に関して／に対して／として／によって"],
      ["意味", "「について・に関して」は話題、「に対して」は対象や対比、「として」は役割、「によって」は手段・原因・行為者などを表します。"],
      ["例文", "環境問題について話します。質問に対して答えます。代表として参加します。調査によって原因が分かりました。"],
      ["使う場面", "説明文や会話で、話の対象・人の役割・結果につながる手段を示すときに使います。"],
      ["注意", "「によって」は意味が複数あります。後ろが受身なら行為者、変化なら原因、方法なら手段になり得ます。"],
      ["練習", "「この制度の話題」を「について」で表す文を作りましょう。"],
      ["答え", "この制度について説明します。「について」は説明の対象を示します。"]
    ]],
    ["N3", "time-expressions", "第7章：時間の範囲と機会", "同時・期間内・繰り返しを表す", [
      ["文型", "名詞 + の間／間に ／ 動詞辞書形・ない形 + うちに ／ 名詞・動詞 + たびに"],
      ["意味", "「間」は期間全体、「間に」は期間中の一点、「うちに」は状態が続く間に、「たびに」は毎回の反復を示します。"],
      ["例文", "夏休みの間、アルバイトをします。留守の間に荷物が届きました。若いうちに経験を積みます。会うたびに元気になります。"],
      ["使う場面", "予定の期間、ある期間中に起きた出来事、機会を逃さない行動、反復する変化を説明します。"],
      ["注意", "「間に」は期間内の出来事、「間」は継続する行動です。文末が一回の出来事か継続かを確認します。"],
      ["練習", "「日本にいる期間中、毎日勉強する」を「間」で表しましょう。"],
      ["答え", "日本にいる間、毎日勉強します。期間全体に続く行動なので「間」です。"]
    ]],
    ["N3", "contrast-concession", "第8章：逆接と追加の論理", "対立・譲歩・追加を表現する", [
      ["文型", "普通形 + ものの ／ 一方で ／ 反面 ／ 上に ／ からといって"],
      ["意味", "「ものの」は期待とのずれ、「一方で・反面」は異なる側面、「上に」は追加、「からといって」は根拠からの早い結論を否定します。"],
      ["例文", "予約したものの、行けませんでした。便利な一方で、費用がかかります。努力したからといって、必ず成功するとは限りません。"],
      ["使う場面", "複数の観点を公平に述べる、反対の結果を示す、理由だけで結論を決められないと説明するときに使います。"],
      ["注意", "「反面」は一つの物事にある二つの側面を示すことが多く、「ものの」は前の事実を認めたうえで結果を対比します。"],
      ["練習", "「便利だが、費用が高い」を「一方で」を使って書きましょう。"],
      ["答え", "このサービスは便利な一方で、費用が高いです。利点と別の側面を対比しています。"]
    ]],
    ["N2", "concession", "第4章：譲歩と対比を組み立てる", "認める内容と主張の違いを示す", [
      ["文型", "普通形 + ものの ／ とはいえ ／ にしても ／ にしろ"],
      ["意味", "前の事実や相手の立場を認めながら、後ろに別の判断・制限・反対の結論を続けます。"],
      ["例文", "制度は改善されたものの、課題は残っています。便利とはいえ、全員に適するとは限りません。"],
      ["使う場面", "説明文や議論で、一面だけで結論を出さず、例外や制約を加えるときに使います。"],
      ["注意", "「とはいえ」は前の内容を受けて譲歩を加える接続表現です。「にしても」は条件を認めても結論が変わらない含みがあります。"],
      ["練習", "「計画はよい。しかし予算が足りない」を「ものの」でつなぎましょう。"],
      ["答え", "計画はよいものの、予算が足りません。評価を認めたうえで制約を続けています。"]
    ]],
    ["N2", "limits-conditions", "第5章：範囲・条件・例外", "適用範囲や条件による違いを明示する", [
      ["文型", "名詞 + に限り／に限らず／を問わず／に応じて"],
      ["意味", "「に限り」は範囲を限定、「に限らず」は範囲を広げ、「を問わず」は条件に左右されないこと、「に応じて」は条件に合わせた変化を表します。"],
      ["例文", "本日に限り、入場無料です。年齢に限らず応募できます。経験を問わず参加できます。人数に応じて席を用意します。"],
      ["使う場面", "案内・規則・募集要項で、誰が対象か、条件が必要か、対応をどう変えるかを説明します。"],
      ["注意", "「に限らず」は対象を追加し、「を問わず」は条件が結果に影響しないことを強調します。"],
      ["練習", "「経験の有無は参加条件でない」を「を問わず」で表しましょう。"],
      ["答え", "経験の有無を問わず参加できます。経験があるかどうかに関係しないことを示します。"]
    ]],
    ["N2", "formal-sequence", "第6章：手順・時点・決定", "行動の前後と決定に至る過程を表す", [
      ["文型", "名詞 + に先立って／に際して ／ 動詞た形 + 上で ／ 名詞・動詞 + 次第"],
      ["意味", "「に先立って」は前準備、「に際して」は機会、「た上で」は先の行動を終えた後、「次第」は条件が整った直後を示します。"],
      ["例文", "公開に先立って内容を確認します。申請に際して本人確認が必要です。説明を聞いた上で決めます。準備ができ次第、連絡します。"],
      ["使う場面", "仕事・手続き・計画の説明で、行動の順番や開始条件を明確にします。"],
      ["注意", "「次第」は「準備でき次第」のように、条件成立後すぐの行動を表す場合があります。接続する動詞の形を確認します。"],
      ["練習", "「内容を確認した後で公開する」を「上で」で表しましょう。"],
      ["答え", "内容を確認した上で公開します。確認を先に終えてから公開する順序です。"]
    ]],
    ["N2", "cause-association", "第7章：原因・変化・基準の表現", "原因や変化に伴う結果を説明する", [
      ["文型", "名詞 + に伴って／によって／を通じて／に基づいて"],
      ["意味", "「に伴って」は連動する変化、「によって」は原因・手段、「を通じて」は媒介・期間、「に基づいて」は判断の根拠を表します。"],
      ["例文", "人口増加に伴って需要が高まりました。調査によって原因が判明しました。記録に基づいて対策を決めます。"],
      ["使う場面", "報告や解説で、変化の連鎖・原因・情報源・判断基準を示します。"],
      ["注意", "「によって」は文脈で意味が変わります。誰が行うか、何が原因か、どの手段を使うかを確認します。"],
      ["練習", "「調査結果を根拠に計画を立てる」を「に基づいて」で表しましょう。"],
      ["答え", "調査結果に基づいて計画を立てます。調査結果が判断の根拠です。"]
    ]],
    ["N2", "necessity-evaluation", "第8章：必要性・不可能・限定", "避けられない行動と評価の限界を表す", [
      ["文型", "動詞ない形 + ざるを得ない ／ 名詞・普通形 + ほかない ／ わけにはいかない"],
      ["意味", "「ざるを得ない・ほかない」は他の選択がないこと、「わけにはいかない」は事情や責任から許されないことを表します。"],
      ["例文", "交通機関が止まり、予定を変更せざるを得ません。約束したので、行かないわけにはいきません。"],
      ["使う場面", "避けられない判断、責任に伴う行動、社会的・個人的な制約を説明します。"],
      ["注意", "「わけにはいかない」は物理的にできない意味とは限らず、責任や常識上しないという意味があります。「する」は「せざるを得ない」です。"],
      ["練習", "「規則なので、確認しないことはできない」を「わけにはいかない」で表しましょう。"],
      ["答え", "規則なので、確認しないわけにはいきません。義務や責任があるため確認が必要です。"]
    ]],
    ["N1", "formal-basis", "第4章：根拠・基準・方針に沿う", "改まった文章で判断の基準を示す", [
      ["文型", "名詞 + に即して／に照らして／に沿って／を踏まえて"],
      ["意味", "「に即して」は実情に合わせる、「に照らして」は基準と比較する、「に沿って」は方針に従う、「を踏まえて」は事実を考慮に入れる表現です。"],
      ["例文", "現状に即して計画を見直します。規定に照らして判断します。合意内容に沿って進めます。意見を踏まえて修正します。"],
      ["使う場面", "報告書・提案・議論で、判断や行動の根拠となる基準を明確にします。"],
      ["注意", "どれも改まった表現ですが、意味は同じではありません。現実への適応、基準との照合、方針の遵守、情報の考慮を区別します。"],
      ["練習", "「新しい調査の結果も考慮して方針を改める」を「踏まえて」で表しましょう。"],
      ["答え", "新しい調査の結果を踏まえて方針を改めます。結果を考慮に入れて行動します。"]
    ]],
    ["N1", "formal-concession", "第5章：強い譲歩と逆接", "前提を認めても成り立つ主張を述べる", [
      ["文型", "名詞・普通形 + にもかかわらず／とはいえ／といえども／ものを"],
      ["意味", "事実や立場を認めたうえで、予想と違う結果や制約を述べます。「といえども」は改まった譲歩、「ものを」は残念さや非難を含むことがあります。"],
      ["例文", "十分に説明したにもかかわらず、誤解が残りました。専門家とはいえ、判断を誤ることはあります。"],
      ["使う場面", "論説や改まった会話で、譲歩を明示しながら主張を続けるときに使います。"],
      ["注意", "「ものを」は書き言葉的で、後悔・不満などの感情を帯びる場合があります。中立的な文章では「ものの」などを選びます。"],
      ["練習", "「経験は豊富だが、今回の条件は特殊だ」を「とはいえ」でつなぎましょう。"],
      ["答え", "経験は豊富とはいえ、今回の条件は特殊です。前半を認めながら、結論に制限を加えています。"]
    ]],
    ["N1", "formal-scope", "第6章：条件・範囲・選択肢を限定する", "条件に左右されない範囲や選択を示す", [
      ["文型", "名詞 + のいかんにかかわらず／を問わず ／ 動詞・名詞 + であれ／にせよ"],
      ["意味", "「いかんにかかわらず・を問わず」は条件に関係しないこと、「であれ・にせよ」はどの選択肢でも結論が同じであることを表します。"],
      ["例文", "理由のいかんにかかわらず、期限は守ってください。規模を問わず応募できます。賛成であれ反対であれ、意見を述べてください。"],
      ["使う場面", "規則・契約・論説などで、適用範囲や条件の例外がないことを明確にするときに使います。"],
      ["注意", "「いかん」は名詞に「のいかん」の形で使う改まった語です。「であれ」は複数の選択肢を並べるときに使えます。"],
      ["練習", "「結果に関係なく、全員へ知らせる」を「いかんにかかわらず」で表しましょう。"],
      ["答え", "結果のいかんにかかわらず、全員に知らせます。結果が通知の有無を左右しません。"]
    ]],
    ["N1", "formal-causality", "第7章：強い可能性・感情・必然性", "書き言葉で結果や感情の強さを伝える", [
      ["文型", "動詞ます形（ますを取る）+ かねない／ずにはおかない／ずにはすまない"],
      ["意味", "「かねない」は望ましくない可能性、「ずにはおかない」は強い作用・感情、「ずにはすまない」は責任や事情上避けられない行動を表します。"],
      ["例文", "確認不足は重大な誤解を招きかねません。その発言は人々の関心を引かずにはおきません。"],
      ["使う場面", "論説や改まった説明で、リスク・強い反応・避けられない対応を述べます。"],
      ["注意", "「かねない」は否定形のように見えて、悪い結果が起きる可能性を表します。「ずにはすまない」は話者の義務感を含みます。"],
      ["練習", "「誤った情報は混乱を招く可能性がある」を「かねない」で表しましょう。"],
      ["答え", "誤った情報は混乱を招きかねません。「招きかねない」は好ましくない結果の可能性です。"]
    ]],
    ["N1", "formal-emphasis", "第8章：限定・本質・到達点を強調する", "書き言葉で対象を限定し、結論を強く示す", [
      ["文型", "名詞 + ならでは／をおいてほかにない ／ にほかならない ／ に至る"],
      ["意味", "「ならでは」はその対象独自の特徴、「をおいてほかにない」は唯一の選択、「にほかならない」は本質の強い断定、「に至る」は過程の到達点です。"],
      ["例文", "この地域ならではの文化です。解決には対話をおいてほかにありません。成功の鍵は準備にほかなりません。議論は合意に至りました。"],
      ["使う場面", "紹介文や論説で、独自性・唯一性・本質・結果に至る過程を強調します。"],
      ["注意", "「にすぎない」は範囲を限定して価値を小さく見せることがあり、「にほかならない」は強く同定するため、意味が逆方向です。"],
      ["練習", "「この地域だけの伝統」を「ならでは」で表しましょう。"],
      ["答え", "この地域ならではの伝統です。「ならでは」はその場所に特有であることを示します。"]
    ]]
  ];
  grammarCourse.forEach(([level, slug, title, summary, sections]) => {
    learningLessons.japanese.push(makeJapaneseUnit(level, "grammar", slug, title, summary, sections));
  });

  const vocabularyAndKanjiCourse = [
    ["N5", "vocabulary", "daily-scenes", "場面別語彙：家・学校・買い物", "よく使う名詞と動詞を短い文で覚える", [
      ["語彙", "家：部屋（へや）、台所（だいどころ）。学校：教室（きょうしつ）、宿題（しゅくだい）。買い物：店（みせ）、値段（ねだん）。"],
      ["読み方", "「宿題」はしゅくだい、「教室」はきょうしつです。漢字の読みは語ごとに声に出して確認します。"],
      ["例文", "教室で宿題をします。店で値段を聞きます。台所にコップがあります。"],
      ["使い分け", "場所の名詞は「に・へ」で位置や方向を、「で」でそこで行う動作を表します。"],
      ["注意", "単語を訳だけで暗記せず、動詞や助詞と一緒に覚えます。「宿題をする」の組み合わせが自然です。"],
      ["練習", "「教室」「勉強する」を使って一文を作りましょう。"],
      ["答え", "教室で勉強します。「で」は勉強という動作の場所です。"]
    ]],
    ["N5", "kanji", "first-kanji", "漢字入門：数・日・人・場所", "基本漢字を語彙と一緒に読む", [
      ["漢字", "一・二・三・四・五、日・月・火・水・木、山・川・人・口・目。"],
      ["読み方", "一人（ひとり）、三日（みっか）、日本（にほん）、山（やま）、川（かわ）。数や日付には特別な読みもあります。"],
      ["意味", "日・月・火・水・木は日付や曜日に、山・川は場所に、人・口・目は人や体に関する語に使われます。"],
      ["使い分け", "漢字単体の読みだけでなく、「日本」「日曜日」「毎日」のような語の中で読みを覚えます。"],
      ["注意", "同じ漢字でも語によって読みが変わります。読み方を一つに決めつけず、単語単位で確認します。"],
      ["練習", "「山」と「川」の読みを使って、二つの場所を言いましょう。"],
      ["答え", "山（やま）、川（かわ）。語の中で読みを覚え、例文で使います。"]
    ]],
    ["N4", "vocabulary", "daily-life", "場面別語彙：予定・移動・手続き", "日常の予定や移動を具体的に説明する", [
      ["語彙", "予定：予約（よやく）、約束（やくそく）、用事（ようじ）。移動：乗り換える（のりかえる）、間に合う（まにあう）。手続き：申し込む（もうしこむ）、必要（ひつよう）。"],
      ["読み方", "「予約する」「申し込む」「間に合う」のように、動詞と目的語・助詞を一緒に覚えます。"],
      ["例文", "病院を予約しました。駅で電車を乗り換えます。締め切りに間に合うように申し込みます。"],
      ["使い分け", "「必要」は物・条件に、「必要がある」は行動に使えます。「締め切りに間に合う」の助詞にも注意します。"],
      ["注意", "似た語でも使う場面が違います。「予約」は席や時間を確保し、「申し込み」は参加・利用を申請します。"],
      ["練習", "「試験に参加するために、今日中に申請する」を「申し込む」で表しましょう。"],
      ["答え", "試験に申し込みます。参加の意思を手続きとして伝えるときに使います。"]
    ]],
    ["N4", "kanji", "daily-kanji", "漢字：移動・時間・生活", "生活に出る漢字を熟語で読む", [
      ["漢字", "駅・電・車・道・通、朝・昼・夜・週・曜、家・族・食・作・歩。"],
      ["読み方", "駅（えき）、電車（でんしゃ）、道路（どうろ）、毎週（まいしゅう）、家族（かぞく）、歩く（あるく）。"],
      ["意味", "駅・電・車は移動、朝・昼・夜・週は時間、家・族・食・作・歩は生活や行動を表す語に使います。"],
      ["使い分け", "「通う」は学校や職場へ定期的に行く、「通る」は道などを移動して過ぎる意味です。"],
      ["注意", "熟語の音読みと単独の訓読みを比べます。「電車」は音読み、「車」は「くるま」と読むことがあります。"],
      ["練習", "「毎週、電車で駅へ行く」を漢字を使って書きましょう。"],
      ["答え", "毎週、電車で駅へ行きます。「毎週・電車・駅」はこの文での読みも確認します。"]
    ]],
    ["N3", "vocabulary", "abstract-words", "語彙：意見・変化・社会", "抽象語の意味と組み合わせを理解する", [
      ["語彙", "意見（いけん）、原因（げんいん）、結果（けっか）、影響（えいきょう）、傾向（けいこう）、確認（かくにん）、判断（はんだん）。"],
      ["読み方", "「原因を調べる」「影響を受ける」「意見を述べる」のように、よく一緒に使う語をまとめて覚えます。"],
      ["例文", "調査で原因を確認し、結果が地域に与える影響を判断します。"],
      ["使い分け", "「確認」は情報が正しいか調べること、「判断」は情報をもとに結論を決めることです。"],
      ["注意", "抽象語は前後の動詞や目的語が意味を決めます。単語だけでなく文全体を読んで選びます。"],
      ["練習", "「資料が正しいか調べる」と「計画を決める」に合う語を選びましょう。"],
      ["答え", "資料を確認する、計画を判断する／決定する。「確認」は点検、「判断」は結論を出すことです。"]
    ]],
    ["N3", "kanji", "social-kanji", "漢字：社会・調査・変化", "抽象的な熟語を文脈から読み取る", [
      ["漢字", "調・査・結・果・変・化・意・見・議・論・経・験。"],
      ["読み方", "調査（ちょうさ）、結果（けっか）、変化（へんか）、意見（いけん）、議論（ぎろん）、経験（けいけん）。"],
      ["意味", "調査・結果は情報収集と結論、変化は状態の違い、意見・議論は考えの提示や検討を表します。"],
      ["使い分け", "熟語の一部の漢字から意味を推測し、文中の助詞や動詞でその推測を確かめます。"],
      ["注意", "似た部首や形を取り違えないよう、書き順より先に語の意味・読み・例文を結び付けます。"],
      ["練習", "「調査の後に分かったこと」を表す語を選びましょう：意見・結果・経験。"],
      ["答え", "結果。調査によって分かった内容や結論を「結果」と呼びます。"]
    ]],
    ["N2", "vocabulary", "academic-vocabulary", "語彙：論説・報告で使う抽象語", "抽象的な語の強さとつながりを見分ける", [
      ["語彙", "課題（かだい）、対策（たいさく）、傾向（けいこう）、制度（せいど）、基準（きじゅん）、維持（いじ）、導入（どうにゅう）。"],
      ["読み方", "「課題に取り組む」「対策を講じる」「基準を設ける」「制度を導入する」の組で覚えます。"],
      ["例文", "調査で明らかになった課題に対し、基準に基づく対策を導入しました。"],
      ["使い分け", "「課題」は解決が必要な問題や取り組むテーマ、「問題」はより広く困難や問いを指します。"],
      ["注意", "報告文の抽象語は、何が原因で何が対策なのか論理関係を追って理解します。"],
      ["練習", "「問題に対応するための具体的な行動」を表す語を選びましょう：基準・対策・傾向。"],
      ["答え", "対策。問題に対処するために取る行動や方法を指します。"]
    ]],
    ["N2", "kanji", "formal-kanji", "漢字：制度・基準・対応", "改まった熟語を文中で読み分ける", [
      ["漢字", "制・度・基・準・対・応・導・入・維・持・影・響。"],
      ["読み方", "制度（せいど）、基準（きじゅん）、対応（たいおう）、導入（どうにゅう）、維持（いじ）、影響（えいきょう）。"],
      ["意味", "制度は仕組み、基準は判断の目安、対応は状況に応じた行動、導入は新しい仕組みを取り入れることです。"],
      ["使い分け", "「基準に基づいて判断する」「状況に対応する」のような助詞との組み合わせを覚えます。"],
      ["注意", "複合語の意味を一字ずつ推測するだけでなく、現代文での使い方を例文で確認します。"],
      ["練習", "「新しい方法を取り入れる」に合う語を選びましょう：維持・導入・影響。"],
      ["答え", "導入。制度や方法などを新しく取り入れることです。"]
    ]],
    ["N1", "vocabulary", "formal-register", "語彙：硬い文章の評価と論理", "改まった語の意味と評価の方向を読む", [
      ["語彙", "懸念（けねん）、顕著（けんちょ）、妥当（だとう）、一貫（いっかん）、遵守（じゅんしゅ）、打開（だかい）、譲歩（じょうほ）。"],
      ["読み方", "「懸念を示す」「妥当な判断」「規則を遵守する」「状況を打開する」のような語の組で覚えます。"],
      ["例文", "顕著な変化が見られたが、評価の妥当性には懸念が残ります。"],
      ["使い分け", "「妥当」は根拠に照らして適切、「一貫」は考えや行動にぶれがない、「譲歩」は一部を認めて譲ることです。"],
      ["注意", "論説では評価語が筆者の立場を示します。肯定・否定の方向と、根拠がどこにあるかを合わせて読みます。"],
      ["練習", "「規則を守る」に合う語を選びましょう：遵守・譲歩・懸念。"],
      ["答え", "遵守。規則や約束を守ることを表します。"]
    ]],
    ["N1", "kanji", "advanced-kanji", "漢字：論説・評価・抽象概念", "高度な熟語の読みと論理上の役割を結び付ける", [
      ["漢字", "懸・念・顕・著・妥・当・遵・守・一・貫・打・開。"],
      ["読み方", "懸念（けねん）、顕著（けんちょ）、妥当（だとう）、遵守（じゅんしゅ）、一貫（いっかん）、打開（だかい）。"],
      ["意味", "懸念は心配、顕著は目立つこと、妥当は適切であること、遵守は規則を守ること、打開は困難を切り開くことです。"],
      ["使い分け", "文章の評価を示す語と、事実を示す語を分けます。評価語は筆者の主張や判断の手がかりになります。"],
      ["注意", "見慣れない熟語でも、文の主語・述語・接続表現を先に確認すると役割を推測しやすくなります。"],
      ["練習", "「目立ってはっきりしている変化」に合う語を選びましょう：顕著・妥当・一貫。"],
      ["答え", "顕著。程度や特徴が目立って明らかであることです。"]
    ]]
  ];
  vocabularyAndKanjiCourse.forEach(([level, category, slug, title, summary, sections]) => {
    learningLessons.japanese.push(makeJapaneseUnit(level, category, slug, title, summary, sections));
  });

  const readingAndListeningCourse = [
    ["N5", "reading", "short-message", "読解練習：短いメッセージ", "質問に関係する人・時刻・場所を見つける", [
      ["本文", "ゆきさんは毎朝七時に起きます。朝ご飯を食べてから、八時に学校へ行きます。今日は雨ですから、バスで行きます。"],
      ["語彙", "毎朝（まいあさ）：every morning ／ 〜てから：after doing ／ 〜ですから：because"],
      ["読み方", "先に質問の「だれ・いつ・どこ・何」を確認し、本文で同じ情報や言い換えを探します。"],
      ["設問", "ゆきさんは今日はどうやって学校へ行きますか。"],
      ["選択肢", "バス ／ 電車 ／ 自転車 ／ 歩いて"],
      ["答え", "バス。本文に「今日は雨ですから、バスで行きます」とあります。"],
      ["解説", "いつもの通学方法ではなく、「今日は」という条件に合う情報を選びます。"]
    ]],
    ["N5", "listening", "daily-plan", "聴解練習：待ち合わせの変更", "最後に決まった時刻と場所を聞き取る", [
      ["場面", "友達二人が駅で会う時間を決めています。"],
      ["スクリプト", "A：日曜日、何時に駅で会いますか。B：十時はどうですか。A：十時は少し早いです。十一時にしましょう。B：はい、十一時に駅で会いましょう。"],
      ["聞くポイント", "最初の提案と、話し合った後の決定を分けます。"],
      ["設問", "二人は何時に会いますか。"],
      ["選択肢", "十時 ／ 十時半 ／ 十一時 ／ 十二時"],
      ["答え", "十一時。最後に「十一時に駅で会いましょう」と決めています。"],
      ["解説", "最初の「十時」は提案のままで、相手が早いと言った後に変更されています。"]
    ]],
    ["N4", "reading", "notices-and-conditions", "読解練習：案内と利用条件", "案内文の曜日・時刻・例外を照合する", [
      ["本文", "市民図書館は月曜日から土曜日まで午前九時から午後六時まで開いています。日曜日は午後五時に閉まります。今週の金曜日は祝日のため休館です。"],
      ["語彙", "市民（しみん）：citizen ／ 休館（きゅうかん）：closed ／ 祝日（しゅくじつ）：public holiday"],
      ["読み方", "案内の基本時間を読み、曜日や祝日などの例外を別に記録します。"],
      ["設問", "今週の金曜日に図書館を利用できますか。"],
      ["選択肢", "午前中だけ利用できる ／ 午後五時まで利用できる ／ 利用できない ／ 午後六時まで利用できる"],
      ["答え", "利用できない。金曜日は祝日のため休館です。"],
      ["解説", "通常の営業時間だけで判断せず、最後に書かれた例外条件を確認します。"]
    ]],
    ["N4", "listening", "schedule-change", "聴解練習：予約時間の変更", "理由と新しい予定をセットで聞く", [
      ["場面", "客が病院の予約を電話で変更しています。"],
      ["スクリプト", "受付：火曜日の予約ですが、担当医が休みになりました。水曜日の午前十時か、木曜日の午後二時はいかがですか。客：水曜日は仕事があります。木曜日の午後二時にお願いします。"],
      ["聞くポイント", "変更理由、提示された候補、客が最後に選んだ時刻を整理します。"],
      ["設問", "客はいつ予約しましたか。"],
      ["選択肢", "火曜日の午前 ／ 水曜日の午前十時 ／ 木曜日の午後二時 ／ 木曜日の午前十時"],
      ["答え", "木曜日の午後二時。客が最後にその時間を選んでいます。"],
      ["解説", "会話には変更前の火曜日と候補の水曜日も出ます。最終的な依頼に注目します。"]
    ]],
    ["N3", "reading", "email-inference", "読解練習：メールの目的と次の行動", "依頼・理由・期限を結び付ける", [
      ["本文", "山田さんへ。資料を確認しましたが、三ページ目の表に古い数字が残っています。会議は明日の午後に変更になりましたので、今日の五時までに修正版を共有してください。修正が難しい場合は、先に連絡をお願いします。佐藤"],
      ["語彙", "修正版（しゅうせいばん）：revised version ／ 共有（きょうゆう）：share ／ 先に：in advance"],
      ["読み方", "メールの目的、変更された予定、相手に求める行動と期限を線で結びます。"],
      ["設問", "山田さんはまず何をする必要がありますか。"],
      ["選択肢", "会議を中止する ／ 表を修正して五時までに共有する ／ 新しい資料を印刷する ／ 佐藤さんに会議室を予約してもらう"],
      ["答え", "表を修正して五時までに共有する。難しい場合は先に連絡します。"],
      ["解説", "会議時間の変更は依頼の背景です。中心の依頼は、表の修正と共有です。"]
    ]],
    ["N3", "listening", "workplace-decision", "聴解練習：仕事の分担を決める", "提案から合意した結論を見つける", [
      ["場面", "同僚二人が発表資料の作成を相談しています。"],
      ["スクリプト", "A：調査結果は私がまとめます。図表も作りましょうか。B：図表は私が担当します。その代わり、説明文を今日中に確認してもらえますか。A：分かりました。では、私は結果と説明文を確認し、あなたは図表を作ってください。"],
      ["聞くポイント", "誰が何をするかを人物ごとにメモし、提案の後の合意を確認します。"],
      ["設問", "Bさんが担当するのは何ですか。"],
      ["選択肢", "調査結果の整理 ／ 説明文の確認 ／ 図表の作成 ／ 発表会の予約"],
      ["答え", "図表の作成。Aさんが「あなたは図表を作ってください」と確認しています。"],
      ["解説", "途中の提案だけでなく、会話の最後に確認された役割分担を答えます。"]
    ]],
    ["N2", "reading", "argument-structure", "読解練習：主張と根拠を区別する", "具体例に隠れた筆者の結論を読む", [
      ["本文", "在宅勤務は通勤時間を減らし、集中しやすい環境を選べる点で有効である。一方、情報共有の仕組みが整っていない職場では、相談の遅れが業務の停滞につながることもある。したがって、導入の効果を判断する際は、勤務場所だけでなく、連絡方法や業務の性質も考慮すべきだ。"],
      ["語彙", "停滞（ていたい）：stagnation ／ 性質（せいしつ）：nature ／ 考慮（こうりょ）：consideration"],
      ["読み方", "利点・問題点・結論を分け、「一方」「したがって」の後で論理がどう変わるか見ます。"],
      ["設問", "筆者の主張に最も近いものはどれですか。"],
      ["選択肢", "在宅勤務はすべての職場で廃止すべきだ ／ 効果は職場の連絡方法や仕事の内容も含めて判断すべきだ ／ 通勤時間だけで導入効果が決まる ／ 集中できる場所は会社だけである"],
      ["答え", "効果は職場の連絡方法や仕事の内容も含めて判断すべきだ。"],
      ["解説", "筆者は利点を認めつつ、条件も考慮した評価が必要だと結論付けています。"]
    ]],
    ["N2", "listening", "briefing-priorities", "聴解練習：説明から優先事項をつかむ", "変更点と実行期限を聞き分ける", [
      ["場面", "担当者がイベント準備の変更をチームに説明しています。"],
      ["スクリプト", "会場の工事が一週間延びたため、展示の設置は来週月曜日に変更します。印刷物は予定どおり金曜日に届きますが、確認作業は会場ではなく事務所で行ってください。設置前に、修正が必要な箇所を一覧にして共有しましょう。"],
      ["聞くポイント", "変わった予定、変わらない予定、場所が変わった作業を表にします。"],
      ["設問", "チームが金曜日までに行うことは何ですか。"],
      ["選択肢", "会場に展示を設置する ／ 印刷物を作り直す ／ 事務所で確認し、修正箇所を共有する ／ 工事を一週間早める"],
      ["答え", "事務所で確認し、修正箇所を共有する。"],
      ["解説", "展示設置は来週に延期ですが、確認と修正箇所の共有は金曜日までに進めます。"]
    ]],
    ["N1", "reading", "qualified-claim", "読解練習：譲歩と限定を含む主張", "筆者の評価とその適用範囲を正確に読む", [
      ["本文", "地域の交通を維持するには、利用者数の少ない路線を一律に廃止するより、運行形態を見直す方が現実的な場合がある。もっとも、需要に応じた減便が移動手段の乏しい住民に過度な負担を課すなら、費用対効果だけで妥当性を判断することはできない。効率化は目的ではなく、必要な移動を持続可能な形で保障するための手段である。"],
      ["語彙", "一律（いちりつ）：uniformly ／ 妥当性（だとうせい）：validity ／ 保障（ほしょう）：ensure"],
      ["読み方", "筆者が認める案、付け加える条件、最後に示す価値基準を段階に分けて読みます。"],
      ["設問", "筆者が交通政策の評価で重視していることは何ですか。"],
      ["選択肢", "路線を一律に廃止すること ／ 利用者数のみで費用を最小化すること ／ 効率だけでなく住民の移動を持続的に確保すること ／ すべての路線を同じ本数で運行すること"],
      ["答え", "効率だけでなく住民の移動を持続的に確保すること。"],
      ["解説", "筆者は効率化自体を否定せず、それが住民の移動を保障する手段であるべきだと限定しています。"]
    ]],
    ["N1", "listening", "qualified-conclusion", "聴解練習：結論と留保を聞き取る", "話者の提案と適用条件を区別する", [
      ["場面", "専門家が新しい制度の試験導入について意見を述べています。"],
      ["スクリプト", "試験地域では手続きの時間が短縮され、利用者の評価も概ね良好でした。ただし、調査期間は三か月に限られ、利用者層も地域全体を代表しているとは言えません。したがって、直ちに全域へ拡大するのではなく、対象を広げた検証を続けたうえで、段階的な導入を検討すべきです。"],
      ["聞くポイント", "成果、留保の理由、話者が勧める次の行動を順番に整理します。"],
      ["設問", "話者が提案している次の行動は何ですか。"],
      ["選択肢", "すぐ全域に拡大する ／ 制度を直ちに廃止する ／ 対象を広げて検証し、段階的な導入を検討する ／ 調査結果を公表しない"],
      ["答え", "対象を広げて検証し、段階的な導入を検討する。"],
      ["解説", "成果を評価しながらも、短い期間と限られた参加者という留保を理由に、慎重な拡大を提案しています。"]
    ]]
  ];
  readingAndListeningCourse.forEach(([level, category, slug, title, summary, sections]) => {
    learningLessons.japanese.push(makeJapaneseUnit(level, category, slug, title, summary, sections));
  });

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
