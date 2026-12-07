/* Curriculum: 5 parts → modules → lesson titles. "*" prefix = bài Học thử (trọng tâm). */
{
const L = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
const rng = (n, f) => Array.from({length: n}, (_, i) => f(i + 1));
const coll = (pre) => [1,2,3,4].flatMap(c => rng(10, t => `${pre} Collection ${c} Test ${t}`));

const P1_TOPICS = L(`
[Q3/2026] The area you live in
[Q3/2026] Studying
[Q3/2026] Work
[Q3/2026] Street markets
[Q3/2026] Secondary school
[Q3/2026] Travelling
[Q3/2026] Collecting things
[Q3/2026] Food
[Q3/2026] The city you live in
[Q3/2026] Computer and tablet
[Q3/2026] Paper / Writing letters
[Q3/2026] Recycling and rubbish
[Q3/2026] Politeness
[Q3/2026] Shoes
[Q3/2026] Names
[Q3/2026] Advertisements/ Commercials
[Q3/2026] Teachers
[Q3/2026] Dreams
[Q3/2026] Tiredness
[Q3/2026] Music
[Q3/2026] Tidiness
[Q3/2026] Watches
[Q3/2026] Shopping
[Q3/2026] Cars
[Q3/2026] Parks
[Q3/2026] Science
[Q3/2026] Outer space and stars
[Q3/2026] Headphones
[Q3/2026] Singing
[Q3/2026] Art
[Q3/2026] Clothes
[Q3/2026] Sunglasses
[Q3/2026] Jokes
[Q3/2026] Morning routines
[Q3/2026] Evening time
[Q3/2026] History
[Q3/2026] Old buildings
[Q3/2026] Films
[Q3/2026] Hometown
[Q3/2026] Home & Accommodation
[Q3/2026] Sports
[Q2/2026] Singing
[Q2/2026] The area you live in
[Q2/2026] Science
[Q2/2026] Memory
[Q2/2026] Teachers
[Q2/2026] Social media
[Q2/2026] Clothing
[Q2/2026] Mirrors
[Q2/2026] Free Time & Weekend
[Q2/2026] Music
[Q2/2026] Tidy
[Q2/2026] Websites
[Q2/2026] Watches
[Q2/2026] Shopping
[Q2/2026] Cars
[Q2/2026] Feeling bored
[Q2/2026] Telling Jokes
[Q2/2026] Reading carefully
[Q2/2026] Parks and Gardens
[Q2/2026] Headphones
[Q2/2026] Travelling
[Q2/2026] Daily routine
[Q2/2026] Stages in life
[Q2/2026] Views
[Q2/2026] Typing
[Q2/2026] Buildings
[Q2/2026] Childhood activities
[Q2/2026] Morning time
[Q2/2026] Gifts
[Q2/2026] Reading
[Q2/2026] Keys
[Q2/2026] Working with old people
[Q2/2026] Pets
[Q2/2026] Dreams
[Q2/2026] Food
[Q2/2026] Sports team
[Q2/2026] Walking
[Q1/2026] Arts
[Q1/2026] Carrying things
[Q1/2026] Shoes
[Q1/2026] Plants
[Q1/2026] Noisy places and quiet places
[Q1/2026] Public spaces
[Q1/2026] Taking a break
[Q1/2026] Rules
[Q1/2026] Museum
[Q1/2026] Doing something well
[Q1/2026] Dream and ambition
[Q1/2026] Advertisements
[Q1/2026] Sharing things
[Q1/2026] Growing fruits and vegetables
[Q1/2026] Going out/cash
[Q1/2026] Working with old people
[Q1/2026] Friends
[Q1/2026] Morning time
[Q1/2026] Gifts
[Q1/2026] Reading
[Q1/2026] Day off
[Q1/2026] Pets
[Q1/2026] Food
[Q1/2026] Sports team
[Q1/2026] Walking
[Q3/2025] Names
[Q3/2025] Birthdays
[Q3/2025] Public transport
[Q3/2025] Snacks
[Q3/2025] Patience
[Q3/2025] Spending time by yourself
[Q3/2025] Spare time
[Q3/2025] Housework and cooking
[Q3/2025] Outer space and stars
[Q3/2025] Singing
[Q3/2025] Saying 'thank you'
[Q3/2025] Praising
[Q3/2025] Libraries
[Q3/2025] Holidays
[Q3/2025] Being busy
[Q3/2025] Parties
[Q2/2025] Flowers
[Q2/2025] Sending messages
[Q2/2025] Geography
[Q2/2025] Birthday
[Q2/2025] Home & Accommodation
[Q2/2025] Writing
[Q2/2025] Patience
[Q2/2025] Neighbours
[Q2/2025] Tidy
[Q2/2025] Family and Friends
[Q2/2025] Music
[Q2/2025] Chocolate
[Q2/2025] Schools
[Q2/2025] Spending time by yourself
[Q2/2025] Makes plan & Time management
[Q2/2025] Free time
[Q2/2025] Colours
[Q2/2025] History
[Q2/2025] Stories
[Q2/2025] Gifts
[Q2/2025] Machine
[Q2/2025] Praising
[Q2/2025] Being busy
[Q2/2025] Saying Thank you
[Q2/2025] Making a list
[Q2/2025] Teenagers
[Q2/2025] Noise
[Q2/2025] Having parties
[Q2/2025] Apps
[Q1/2025] Hats and caps
[Q1/2025] Mirrors
[Q1/2025] Swimming
[Q1/2025] Friends
[Q1/2025] Daily routine
[Q1/2025] T-shirts
[Q1/2025] Happy things
[Q1/2025] Language
[Q1/2025] Films
[Q1/2025] Websites
[Q1/2025] Makes plan & Time management
[Q1/2025] Books and Reading Habits
[Q1/2025] Sitting
[Q1/2025] Computers
[Q1/2025] Evenings
[Q1/2025] Cars
[Q1/2025] Talents
[Q1/2025] Watches
[Q1/2025] Old buildings
[Q1/2025] Lost and Found
[Q1/2025] Sports program
[Q1/2025] Dreams
[Q1/2025] Street markets
[Q1/2025] Emails
[Q1/2025] Meeting new people
[Q1/2025] Art and drawing
[Q1/2025] Taking photos
[Q1/2025] Stories
[Q1/2025] Borrowing and Lending
[Q1/2025] Hobbies
[Q3/2024] Meet new friends/people
[Q3/2024] Place of work and study
[Q3/2024] Good view
[Q3/2024] Laughing
[Q3/2024] Teamwork
[Q3/2024] Fishing
[Q3/2024] Perfume
[Q3/2024] Roads and streets
[Q3/2024] Coins
[Q3/2024] Teachers
[Q3/2024] Bikes
[Q3/2024] Challenges
[Q3/2024] Childhood memory
[Q3/2024] Staying at home
[Q3/2024] Schools and Workplaces
[Q3/2024] Exciting activities
[Q3/2024] News
[Q3/2024] Internet
[Q3/2024] Breakfast
[Q3/2024] Music/ Musical Instruments
[Q3/2024] Films
[Q3/2024] Language
[Q3/2024] The city you live in
[Q3/2024] Library
[Q3/2024] Happy things
[Q3/2024] T-shirt
[Q3/2024] Doing sports
[Q3/2024] Daily Routine
[Q3/2024] Science
[Q3/2024] Holidays
[Q3/2024] Relax
[Q3/2024] Number
[Q3/2024] Pen & Pencil
[Q3/2024] Sharing
[Q3/2024] Morning Routine
[Q3/2024] Plants
[Q3/2024] Work or studies
[Q3/2024] Social Media
[Q3/2024] Home & Accommodation
[Q3/2024] Hometown
[Q3/2024] The area you live in
[Q2/2024] Shopping
[Q2/2024] Weather
[Q2/2024] Childhood memory
[Q2/2024] Staying at home
[Q2/2024] Schools
[Q2/2024] Workplaces
[Q2/2024] Exciting activities
[Q2/2024] E-books and paper books
[Q2/2024] News
[Q2/2024] Breakfast
[Q2/2024] Life stages
[Q2/2024] Holidays
[Q2/2024] Colours
[Q2/2024] Internet
[Q2/2024] Morning routines
[Q2/2024] Mobile phone
[Q2/2024] Doing sports
[Q2/2024] Daily routine
[Q2/2024] Science
[Q2/2024] Library
[Q2/2024] Keys
[Q2/2024] Jewelry
[Q2/2024] Relax
[Q2/2024] Weekends
[Q2/2024] Number
[Q2/2024] Art
[Q2/2024] Outer space and stars
[Q2/2024] T-shirt
[Q2/2024] Staying up
[Q2/2024] Happy things
[Q2/2024] Chocolate
[Q2/2024] Pen & Pencil
[Q2/2024] Language
[Q2/2024] Sharing
[Q2/2024] Small businesses
[Q2/2024] The city you live in
[Q2/2024] Work or studies
[Q2/2024] Video games
[Q2/2024] The area you live in
[Q2/2024] Sunglasses
[Q2/2024] Social media
[Q2/2024] Singing
[Q2/2024] Money
[Q2/2024] Memory
[Q2/2024] Hometown
[Q2/2024] Home & Accommodation
[Q2/2024] Feeling bored
[Q2/2024] Crowded place
[Q2/2024] Collecting things
[Q2/2024] Celebrity news
[Q2/2024] Cakes
[Q2/2024] Advertisement
[Q2/2024] Asking for help
Bike
Clothing
Vacation
Sunglasses
Volunteering & Charity
Social Media
Maps
Video Games
Running
Colors
Chatting
Cakes and Sweets
Noise
Public transport
Advertisements/commercials
Quiet place
Crowded places
Musical instruments
Losing things
Tea or Coffee
Boredom
Films
Fish and Fishing
Spending money
Gifts
News
Helping others
Geography
Robots
Art
Chocolate
Happy things
Jewelry
Keys
Library
Music
Outer space and stars
Schools
Small Business
Sports
Staying up
T-shirts
The area you live in 2
Weekend 2
Hometown
The area you live in
Housework and Cooking
Morning time
Names
Public transportation
Puzzles
Singing
Snacks
Social media
Technology
Writing
Doing Sports
Books and reading habits
Old building
*Home/ Accommodation
Watch
Talents
Sitting down
Meeting places
Evening time
Computers
Collecting things
Boring things
Advertisement
Memory
Cars
Losing and finding things
Time management
Shopping at street markets
Mobiles/ cell phones
New places
Maths
TV program
Spending time with others
Weather
App
Colours
Getting lost
Public gardens and parks
Pets and animals
Concentration
Science
Shoes
*Headphones and microphones
*Handwriting
Sweets & Cakes
History
Watching sports
Cinemas
Websites
Dreams
Daily routine
Taking photos
Drawing and Art galleries
Emails
Mirrors
Weekend
Work
Study
`);

const P2_TOPICS = L(`
[Q3/2026] Describe a crowded place you went to
[Q3/2026] Describe a gift you gave to someone
[Q3/2026] Describe a party that was held after a special event
[Q3/2026] Describe a time when you changed an important decision of yours
[Q3/2026] Describe a time you made an important decision and were happy with the result
[Q3/2026] Describe a long-term goal/ambition you would like to achieve
[Q3/2026] Describe a happy person you know
[Q3/2026] Describe a live sports event you watched and liked
[Q3/2026] Describe a person who is good at making things by hand (toys, furniture, etc.)
[Q3/2026] Describe an important decision that you made.
[Q3/2026] Describe someone who is older than you that you admire
[Q3/2026] Describe a noisy place you have been to
[Q3/2026] Describe a time when you worked in a group
[Q3/2026] Describe a change that you made recently
[Q3/2026] Describe an important river, lake or area of water in your country
[Q3/2026] Describe a person you know who is very organized
[Q3/2026] Describe your least favourite movie
[Q3/2026] Describe an activity you usually do that wastes your time
[Q3/2026] Describe a long trip that you often take but do not like
[Q3/2026] Describe a person who learns history and loves history
[Q3/2026] Describe a time when you had to listen to someone talking but you weren’t very interested
[Q3/2026] Describe an experience that you were proud of
[Q3/2026] Describe an enjoyable evening you had with your friends
[Q3/2026] Describe a gift you would like to buy for your friend
[Q3/2026] Describe a person you know who really likes taking photos
[Q3/2026] Describe a time when you interviewed a famous person
[Q3/2026] Describe a new skill you learned when you were a child
[Q3/2026] Describe a famous person in your local area
[Q3/2026] Describe a time when you saved money to buy something you wanted
[Q3/2026] Describe a place where you don't like the music they play
[Q2/2026] Describe a person who has chosen a career in the medical field (e.g. doctor, nurse, vet)
[Q2/2026] Describe a type of favourite food that you ate at a special event
[Q2/2026] Describe a time you changed your opinion
[Q2/2026] Describe an interesting building that you would like to visit
[Q2/2026] Describe a person who is good at learning languages
[Q2/2026] Describe a piece of advertisement which is about a famous person
[Q2/2026] Describe a person who has not replied to your messages for a long time
[Q2/2026] Describe a story you knew that involves an animal (like in a movie or a book)
[Q2/2026] Describe a law of environment protection that you would like to introduce
[Q2/2026] Describe a person you know who successfully achieved something difficult
[Q2/2026] Describe a place you have been to and felt bored
[Q2/2026] Describe a place you went to on holiday that you would recommend
[Q2/2026] Describe an interesting video you watched in social media
[Q2/2026] Describe a problem of technology you have encountered, like a computer or a cell phone
[Q2/2026] Describe a piece of local news that people are interested in
[Q2/2026] Describe a live sport match you have watched
[Q2/2026] Describe a person you know about who runs a successful business
[Q2/2026] Describe a tall building in your town that you like or dislike
[Q2/2026] Describe a person you know who encourages people to protect the environment or nature
[Q2/2026] Describe a time when you had to pay more than you expected for something
[Q2/2026] Describe a person who you think is good at planning things
[Q2/2026] Describe an ambition you have had for a long time
[Q2/2026] Describe a home that you like to visit but did not want to live in
[Q2/2026] Describe a place you'd like to visit in your free time
[Q2/2026] Describe an occasion when you got up extremely early
[Q2/2026] Describe a new law that you want to implement in your country
[Q2/2026] Describe a story you read recently
[Q2/2026] Describe a city that you have been to and enjoy visiting
[Q2/2026] Describe a shopping place you often go to
[Q2/2026] Describe a place which is far away that you would like to visit in the future
[Q1/2026] Describe a place with a lot of trees that you would like to visit (for example, forest, oasis)
[Q1/2026] Describe a friend of yours who likes to sing
[Q1/2026] Describe a time when it was important to tell your friend the truth
[Q1/2026] Describe a wild animal that you want to know more about
[Q1/2026] Describe a good friend who is important to you
[Q1/2026] Describe an occasion when you lost your way
[Q1/2026] Describe a trip you would like to make again
[Q1/2026] Describe a natural talent that you want to improve
[Q1/2026] Describe a person you know who runs a family business
[Q1/2026] Describe a friend of yours who has a good habit
[Q1/2026] Describe an important old thing that your family has kept for a long time
[Q1/2026] Describe a time when someone apologized to you
[Q1/2026] Describe the time when you first talked in a foreign language
[Q1/2026] Describe an exciting activity you have tried for the first time
[Q1/2026] Describe a book you read that you found useful
[Q1/2026] Describe an interesting building you saw during a trip
[Q1/2026] Describe an important decision made with the help of other people
[Q1/2026] Describe a great dinner you and your friends or family members enjoyed
[Q1/2026] Describe a talk you gave to a group of people
[Q1/2026] Describe a water sport you want to try
[Q1/2026] Describe a long journey you had
[Q1/2026] Describe a time when the electricity suddenly went off
[Q1/2026] Describe a time when you broke something
[Q1/2026] Describe an interesting traditional story
[Q1/2026] Describe an invention that is useful in your daily life
[Q1/2026] Describe a piece of technology (not a phone) that you would like to own
[Q1/2026] Describe a child you know who likes drawing very much
[Q1/2026] Describe a person who makes plans a lot
[Q1/2026] Describe an occasion when you were not allowed to use your mobile phone.
[Q1/2026] Describe your perfect job
[Q1/2026] Describe an occasion when many people were smiling
[Q1/2026] Describe a program or app on your computer or phone
[Q1/2026] Describe a movie you watched recently that you felt disappointed about
[Q3/2025] Describe a famous person you’d like to meet
[Q3/2025] Describe an unusual building you'd like to visit
[Q3/2025] Describe a place you visited and enjoyed in the countryside
[Q3/2025] Describe a person who shows his or her feelings openly
[Q3/2025] Describe a film that you want to watch again
[Q3/2025] Describe a time when you shared something with others
[Q3/2025] Describe a sports competition you watched
[Q3/2025] Describe a program you like to watch
[Q3/2025] Describe someone's house or apartment you think is good
[Q3/2025] Describe a city you've been to and want to visit again
[Q3/2025] Describe a place in your country or part of your country that you would like to recommend to travellers
[Q3/2025] Describe a place where you saw animals
[Q3/2025] Describe a singer you like
[Q3/2025] Describe an impressive conversation that you remember well
[Q3/2025] Describe an argument two of your friends had
[Q3/2025] Describe an outdoor sport that you would like to do
[Q3/2025] Describe a person from a different cultural background whom you enjoy spending time with
[Q2/2025] Describe an intelligent person you know
[Q2/2025] Describe a friend from your childhood whom you remember very well
[Q2/2025] Describe an unusual and interesting building you would like to visit
[Q2/2025] Describe an article on health you read in a magazine
[Q2/2025] Describe a time when you saw a child behave badly in public
[Q2/2025] Describe a disagreement you had with someone
[Q2/2025] Describe a skill that you think you can teach other people
[Q2/2025] Describe a beautiful sky you enjoyed seeing
[Q2/2025] Describe a problem you had while shopping online and in stores
[Q2/2025] Describe something that you did with one or more people
[Q2/2025] Describe a sport you enjoyed when you were young
[Q2/2025] Describe a film that made you laugh
[Q2/2025] Describe a character in a film or TV show
[Q2/2025] Describe a person who you think wears unusual clothes
[Q2/2025] Describe a goal you set that you tried your best to achieve
[Q2/2025] Describe a person you disliked at first but ended up being friends with
[Q2/2025] Describe a shop or store you enjoy visiting
[Q2/2025] Describe a time when you were happy that someone persuaded you to do something
[Q2/2025] Describe a sports event you would like to watch
[Q2/2025] Describe a website that sells second-hand items
[Q2/2025] Describe an advertisement which introduced a product you have seen
[Q2/2025] Describe a time when you and some other people made a plan to do an activity
[Q2/2025] Describe an interesting decision that you and your friend made together
[Q1/2025] Describe a foreign country you would like to visit in the future
[Q1/2025] Describe a place in a village that you have visited
[Q1/2025] Describe a positive change that you have made recently in your daily routine
[Q1/2025] Describe a time when your vehicle broke down on your trip
[Q1/2025] Describe a job that is useful to the society
[Q1/2025] Describe a time when you were stuck in a traffic jam for a very long time
[Q1/2025] Describe an occasion when someone gave you positive advice or suggestions about your work/study
[Q1/2025] Describe a popular person in your country
[Q1/2025] Describe a traditional product in your country
[Q1/2025] Describe something you do that can help you concentrate on work/study
[Q1/2025] Describe a contest or competition you would like to participate in
[Q1/2025] Describe an occasion that you lost something in public
[Q1/2025] Describe something you do to keep fit and healthy
[Q1/2025] Describe a family member who you want to work with in the future
[Q1/2025] Describe something that surprised you and made you happy
[Q1/2025] Describe a quiet place you like to go
[Q1/2025] Describe an interesting neighbor
[Q1/2025] Describe an important event you celebrated
[Q1/2025] Describe an ambition that you haven't achieved
[Q1/2025] Describe a person who contributes to society
[Q1/2025] Describe a skill that you learned from older people
[Q1/2025] Describe a long walk you had
[Q1/2025] Describe a person you only met once recently and want to know more about
[Q1/2025] Describe a course that impressed you a lot
[Q1/2025] Describe someone you like to spend time with
[Q1/2025] Describe a special cake you received from others
[Q1/2025] Describe an interesting song
[Q1/2025] Describe an interesting discussion you had with your friend
[Q1/2025] Describe a thing you did to learn another language
[Q1/2025] Describe a person who you regularly follow on social media
[Q1/2025] Describe a rule you dislike and would like to change in the future
[Q1/2025] Describe an item of clothing that someone gave you
[Q1/2025] Describe a city that you think is very interesting or famous
[Q1/2025] Describe a time you visited a new place
[Q1/2025] Describe a story someone told you and you remember
[Q1/2025] Describe a gift you would like to buy for your friend
[Q1/2025] Describe a toy you liked in your childhood
[Q1/2025] Describe an old person you know who has had an interesting life
[Q1/2025] Describe a time when you helped a child
[Q1/2025] Describe something you received for free
[Q1/2025] Describe a countryside that you have been to
[Q1/2025] Describe a time when someone asked for your opinion
[Q1/2025] Describe a difficult decision that you made and had a good result
[Q1/2025] Describe a time you used your cell phone or smartphone to do something important
[Q1/2025] Describe a way or change that helps you save a lot of time
[Q1/2025] Describe a friend you like to talk with
[Q1/2025] Describe something you bought but returned in the end
[Q1/2025] Describe a person you spend a lot of time with
[Q3/2024] Describe a person from whom others like to ask for advice
[Q3/2024] Describe a person you know who has chosen a career in the medical field (e.g. a doctor, a nurse)
[Q3/2024] Describe a person who likes to make things by hand (e.g. toys, furniture)
[Q3/2024] Describe a person who likes to read a lot
[Q3/2024] Describe a person who has strong opinions
[Q3/2024] Describe a person who thinks music is important and enjoys music
[Q3/2024] Describe a person who you are happy to know
[Q3/2024] Describe your favorite food at a traditional festival or a special event in your country
[Q3/2024] Describe an ideal and perfect place where you would like to stay (e.g. a house, an apartment)
[Q3/2024] Describe an online video in which you learned something new
[Q3/2024] Describe a time when you received good service in a shop/store
[Q3/2024] Describe a time when you answered a phone call from someone you didn’t know in a public place
[Q3/2024] Describe a movie you watched and enjoyed recently
[Q3/2024] Describe a time when you lost an important and valuable item
[Q3/2024] Describe a challenge you faced that you thought was rather difficult
[Q3/2024] Describe an old friend you had lost touch with and got in contact with again
[Q3/2024] Describe something you did in your study/work that has made you feel confident
[Q3/2024] Describe a prize you have received recently (e.g. money, something valuable, a medal)
[Q3/2024] Describe a sport you watched and would like to try
[Q3/2024] Describe a time when you missed or were late for an important meeting/event
[Q3/2024] Describe a cultural place that you would like to learn the culture there (e.g. a library, museum, theater)
[Q3/2024] Describe a public park or garden
[Q3/2024] Describe a place in your hometown/city that is different from other places and that you enjoy visiting with your parents/friends
[Q3/2024] Describe a place in your city you have been to where you can see wildlife (e.g. animals, birds, insects, plants)
[Q3/2024] Describe someone else’s room you enjoy spending time in
[Q3/2024] Describe a crowded place you went to
[Q3/2024] Describe a place (city/town) that is good for people to live in
[Q3/2024] Describe an interesting place you have been to with a friend
[Q3/2024] Describe a tourist attraction that very few people visit but you think is interesting
[Q3/2024] Describe a subject that you would like to learn in the future
[Q3/2024] Describe a time that you showed something new to others
[Q3/2024] Describe the most expensive item you have ever bought
[Q3/2024] Describe an occasion when your family asked you for help
[Q2/2024] Describe a picture/ photograph that you like
[Q2/2024] Describe something that you did with someone/a group of people
[Q2/2024] Describe someone (a famous person) that is a role model for young people
[Q2/2024] Describe a subject that you would like to learn in the future
[Q2/2024] Describe a natural place (e.g. parks, mountains)
[Q2/2024] Describe a risk you took that you thought would lead to a terrible result but ended up with a positive result
[Q2/2024] Describe someone you know who made a good decision recently
[Q2/2024] Describe a place where you have taken photos more than once
[Q2/2024] Describe a person you really enjoy studying/working with
[Q2/2024] Describe a tourist attraction that very few people visit but you think is interesting
[Q2/2024] Describe a person who encouraged you to achieve your goal
[Q2/2024] Describe an interesting place you have been to with a friend
[Q2/2024] Describe a sport that you only have watched before but have not played yourself
[Q2/2024] Describe a new law you would like to introduce in your country
[Q2/2024] Describe a special meal that someone made for you
[Q2/2024] Describe a place you have been to where things are expensive
[Q2/2024] Describe an indoor or outdoor place where it is easy for you to study
[Q2/2024] Describe a person who thinks music is important and enjoys music
[Q2/2024] Describe an important plant in your country
[Q2/2024] Describe a person who likes to buy goods with low prices
[Q2/2024] Describe a place (city/town) that is good for people to live in
[Q2/2024] Describe a time you taught something new to a younger person
[Q2/2024] Describe an enjoyable journey by public transport
[Q2/2024] Describe something you own that you want to replace
[Q2/2024] Describe an activity you enjoyed in your free time when you were young
[Q2/2024] Describe a person who you are happy to know
[Q2/2024] Describe a time when someone gave you something that you really wanted
[Q2/2024] Describe your favorite place in your house where you can relax
[Q2/2024] Describe an occasion you wore the best clothes
[Q2/2024] Describe a historical building you have been to
[Q2/2024] Describe a place you visited where the air was polluted
[Q2/2024] Describe a difficult thing you did and succeeded
[Q2/2024] Describe a website you often visit
[Q2/2024] Describe a trip you were looking forward to but was delayed
[Q2/2024] Describe a place you would like to go to relax
[Q2/2024] Describe a time you had to finish something quickly
[Q2/2024] Describe a time you bought something from a street (or outdoor) market
[Q2/2024] Describe a time when someone who did quite well in a team (e.g. schoolwork or a community)
Describe a job you think interests people
Describe a place you have been to where there were lots of people
Describe a person who just moved into your community and brought positive influence
Describe a popular person (who) you know.
Describe the type of clothes that you usually (like to) wear.
Describe an invention that changed people's lives.
Describe something you did that was new or exciting.
Describe a difficult task that you completed at work/study that you felt proud of.
Describe a good advertisement that you think is useful
Describe a sportsperson from your country who did well in a sports event
Describe a time you received bad service in restaurants/shops
Describe a science subject that you are interested in (Biology, Robotics, etc.)
Describe an occasion when you have to wait for a good thing to happen
Describe a party that you enjoyed
Describe an activity that made you feel tired
Describe a time when you gave good advice to someone
Describe a rule that is important in your school or at work
Describe a problem you have when you use computer
Describe a beautiful city that you have visited
Describe a period of time that changed your life
Describe a person who has interesting ideas and opinions
Describe a person you know who you think is successful
Describe someone you don’t know but would like to know more about
Describe a foreigner you know who speaks your language (Vietnamese) well
Describe a park/garden you have enjoyed visiting
Describe an impressive work of art (such as a painting) you saw
Describe a person who likes to cook for others
Describe a place in your country that you are interested in
Describe a photo that makes you feel happy
Describe a noisy place you have been to
Describe a time when you taught a friend/relative something
Describe a new development in the area where you live (e.g. shopping mall, park...)
Describe a historical period you would like to learn
Describe an unusual meal you had
Describe another city you would like to visit for a short time
Describe a time when you missed or were late for a meeting
Describe something you did that made you feel proud
Describe your first day at school that you remember
Describe a daily routine that you enjoy
Describe a time when you made a complaint and were satisfied with the result
Describe something that you did with someone or a group of people
Describe a piece of good news that you heard about someone you know well
Describe a website you use regularly
Describe something you would like to learn in the future
Describe a piece of technology you own that you feel is difficult to use
Describe an advertisement you have seen but you did not like
Describe a person you met at a party who you enjoyed talking with
Describe a person you have met who you want to work or study with
Describe an interesting old person you met
Describe a film character played by an actor or actress whom you admire
Describe an object that you think is beautiful
Describe a photo you took that you are proud of
Describe a time when you forgot/missed an appointment
Describe a time when you received money as a gift
Describe a time when you saw a lot of plastic waste (e.g. in a park, on the beach, etc.)
Describe a time when you needed to search for information
Describe an outdoor activity you did in a new place recently
Describe a person who inspired you to do something interesting
Describe a time you made a decision to wait for something
Describe a person who likes to dress fashionably/well
Describe a person you know who loves to grow plants (vegetables, fruits, flowers)
Describe a time you received positive feedback
Describe an important thing you learned (not at school or college)
Describe an impressive English lesson you had and enjoyed
Describe a story or novel you have read that you found interesting
Describe a popular place for sports
Describe a time when you were stuck in a traffic jam.
Describe an occasion that you lost something
Describe a traditional product in your country
Describe something you do to keep fit and healthy
Describe an important river/lake in your country
Describe an interesting neighbour
Describe a time you were very busy
Describe a family member who you want to work with in the future
Describe a contest/competition you would like to participate in
Describe something you do that can help you concentrate on work/study
*Describe something that surprised you
Describe an important event you celebrated
Describe a positive change that you made in your life
Describe a special day out that cost you little money/didn't cost you much
Describe an invention that has changed the world in a positive way
Describe a time when you helped a child
Describe a quiet place you like to go
Describe an ambition that you haven't achieved
Describe a course that impressed you a lot
*Describe a person you only met once and want to know more about
Describe a place in a village that you visited
Describe something important to you that your family has had for a long time
Describe a time when you had to do something difficult, and you succeeded
Describe a famous city that you think is interesting
Describe a person you follow regularly on social media
Describe a person you know who does a job which is useful to society
Describe something you think it would be interesting to learn more about
Describe a person who impressed you most when you were in primary school
Describe a time when you moved to a new home or school
Describe an expensive item that you bought and regretted
Describe a good service you received (company or store/shop)
Describe a place you visited on vacation
Describe a businessman you admire
Describe a foreign person who you have heard or known that you think is interesting
Describe a difficult decision that you once made
Describe a bicycle/motorcycle/car trip you would like to go
Describe a creative person(an artist/musician/...) whose work you admire
Describe an exciting book you have read
Describe a time you were friendly to someone you didn't like
Describe an activity you usually do that wastes your time
Describe a café you'd like to visit
Describe an athlete that you admire
Describe a time when you waited for something special that would happen
Describe a habit your friend has and you want to develop
Describe a person who solved a problem in a smart way
Describe a time when you got up early
Describe a skill that was difficult for you to learn
Describe a time when you received something without having to pay for it
Describe a song that you think is interesting
Describe a toy that you often played with as a child
Describe a person that you enjoy spending time with
Describe a rule (in school or work) that you don't like
Describe a time you visited a new place
Describe an apartment or a house that you would like to live in near future
Describe something you did that helped you to learn another language
Describe a useful skill you learned from an older person
Describe a long walk you ever had
Describe a thing you cannot live without (not cell phone or computer)
Describe a story someone told you and you remember
Describe a special cake you received from others
Describe a gift you would like to buy for your friend
Describe a selfie which you catch in your mobile phone on your favourite occasion
Describe an item of clothing that someone gave you
Describe a lesson that you remember well
Describe an interesting discussion that you had with friends
Describe a time when you were preparing for a happy event
Describe a situation when something in your house was broken or stopped working
Describe a place in the countryside that you visited
*Describe a historical event from your country
Describe a time when you gave some helpful advice to someone
Describe a time when you felt proud of a family member
*Describe your favourite famous person
Describe an interesting conversation you had with an old person
Describe a job you would not like to do
Describe a person who is good at teamwork
Describe a person you know who likes to talk a lot
Describe an important journey that was delayed
Describe an occasion when you used a map
Describe a useful object in your home that you can not live without
Describe an exciting activity that you experienced with someone else
Describe something you did or need to do quickly in a short time
Describe an occasion when somebody or something was making a lot of noise
Describe an activity you enjoyed doing when you were at primary school
Describe a time you wore a uniform for work or school
Describe a time when you helped someone (whom you worked or studied with)
Describe a movie that made you have strong emotions after watching it
Describe an outdoor activity you did in a new place recently that made you happy
Describe a street market you have been to
Describe a useful skill that you learned when you were a teenager
Describe a time when you were very busy
Describe a life goal that you have had for a long time
Describe an unusual holiday or vacation you went on
Describe an occasion when you saw someone complaining about something in public (in a restaurant or other places)
Describe a person who is good at making people feel welcome in his/her home
Describe a public facility that has been renovated and improved
Describe something you do regularly to help you study or work
Describe a thing lost by others but found by you
`);

const SOUNDS = L(`
Giới thiệu về âm hữu thanh và vô thanh trong tiếng anh
Phụ âm /b/
Phụ âm /d/
Phụ âm /dʒ/
*Phụ âm /ʒ/
Phụ âm /f/
Phụ âm /g/
Phụ âm /h/
Phụ âm /k/
Phụ âm /l/
Phụ âm /m/
Phụ âm /n/
Phụ âm /ŋ/
Phụ âm /p/
Phụ âm /r/
Phụ âm /s/
Phụ âm /ʃ/
Phụ âm /t/
Phụ âm /tʃ/
Phụ âm /θ/
Phụ âm /ð/
Phụ âm /v/
Phụ âm /w/
Phụ âm /y/
Phụ âm /z/
Giới thiệu về nguyên âm
Nguyên âm /i/
Nguyên âm /ɪ/
Nguyên âm /eɪ/
Nguyên âm /æ/
Nguyên âm /ɛ/
Nguyên âm /ə/
Nguyên âm /ʌ/
Nguyên âm /u/
Nguyên âm /ʊ/
Nguyên âm /o/
Nguyên âm /ɑ/ (và nguyên âm /ɔ/)
Nguyên âm /ɑɪ/
Nguyên âm /ɑʊ/
Nguyên âm /ɔɪ/
Nguyên âm có -r
Cụm phụ âm /kw/
Cụm phụ âm /st/
Cụm phụ âm /sk/
Cụm phụ âm /ks/
Cụm phụ âm /sp/
Cụm phụ âm /sl/
Các cụm phụ âm khác
Giới thiệu về âm đuôi của từ
*Âm đuôi -s
Âm đuôi -ed
`);

const listeningTests = [...coll('IELTS'), ...rng(10, i => `IELTS Simulation Listening test ${i}`), ...rng(9, i => `BC IELTS listening test ${i}`), ...rng(4, i => `BC Asia - Listening Test ${i}`), ...rng(20, i => `IELTS Sample Listening test ${i}`)];
const fixList = (sk) => [...rng(10, i => `Chữa chi tiết Collection 1 ${sk} Test ${i}`), ...rng(10, i => `Chữa chi tiết Simulation ${sk} Test ${i}`), ...rng(9, i => `Chữa chi tiết BC Test ${i}`), ...rng(20, i => `Chữa chi tiết IELTS Sample Test ${i}`)];
const readingVocab = [...[1,2,3,4].flatMap(c => rng(10, t => [1,2,3].map(p => `IELTS Collection ${c} Test ${t} | Passage ${p}`)).flat()), ...rng(10, t => [1,2,3].map(p => `IELTS Simulation Reading Test ${t} | Passage ${p}`)).flat()];

window.CUR = [
 {id:'p1', short:'Nền tảng', name:'Phần 1 · Từ vựng & Ngữ pháp', mods:[
  {id:'vocab', kind:'vocab', name:'[Vocabulary] Từ vựng theo chủ đề', t:L(`
Relationships, families and early learning (Các mối quan hệ, gia đình và giáo dục sớm)
The body, the mind (Cơ thể, tâm trí)
Diet, health and exercise (Chế độ dinh dưỡng, sức khỏe và luyện tập)
Life, leisure (Cuộc sống, thời gian rảnh)
*Study, education, research (Học tập, giáo dục, nghiên cứu)
Language, linguistics (Ngôn ngữ, ngôn ngữ học)
Tourism, travel (Du lịch)
Time, history (Thời gian, lịch sử)
Flora and fauna, agriculture (Hệ thực vật, nông nghiệp)
Space, the planets (Không gian, các hành tinh)
Design and innovation (Thiết kế và đổi mới)
Technology (Công nghệ)
Globalisation (Toàn cầu hóa)
*Urbanisation (Đô thị hóa)
Business (Kinh doanh)
The arts (Nghệ thuật)
The environment (Môi trường)
Natural resources and alternative fuels (Tài nguyên thiên nhiên và các nguồn năng lượng thay thế)
Crime and punishment (Tội phạm và hình phạt)
The media (Truyền thông)`)},
  {id:'pos', kind:'text', name:'[Grammar] Parts of speech - Từ loại', t:L(`
Tổng quan về từ loại và cụm từ
Danh từ
Từ hạn định
Đại từ
Tính từ và trạng từ
Các cấu trúc so sánh
Giới từ
Liên từ`)},
  {id:'tense', kind:'text', name:'[Grammar] Tenses - Thì', t:L(`
Tổng quan động từ
*Thì hiện tại
*Thì quá khứ
*Thì hiện tại hoàn thành
Thì quá khứ hoàn thành
Thì tương lai
Động từ khuyết thiếu
Các dạng thức của động từ
Cụm động từ (phrasal verbs)`)},
  {id:'clause', kind:'text', name:'[Grammar] Clauses - Mệnh đề', t:L(`
Tổng quan về mệnh đề và câu
Mệnh đề quan hệ
Câu điều kiện
Câu gián tiếp
Câu bị động`)},
  {id:'gw', kind:'text', name:'[Grammar] in Writing - Văn viết', t:L(`
Các cách sắp xếp văn bản
Liên kết ý: sử dụng liên từ, trạng ngữ và trạng từ, các cụm liên từ
Thể hiện vị trí của người viết trong văn bản: thông qua đại từ, trạng từ, động từ, tính từ
Các động từ dễ gây nhầm lẫn
Danh từ hóa trong văn viết: cách biến những từ loại khác thành danh từ
Các danh từ dễ gây nhầm lẫn
Cách dùng dấu câu
Những lỗi chính tả phổ biến`)}
 ]},
 {id:'p2', short:'Listening', name:'Phần 2 · Listening', mods:[
  {id:'lguide', kind:'text', name:'Hướng dẫn làm các dạng câu hỏi trong IELTS Listening', t:L(`
Tổng quan bài thi IELTS LISTENING
Listening skill: Identifying paraphrase
Listening skill: Predicting
Listening skill: Numbers and letters
Listening skill: Identifying distractors
Listening skill: Signposting words
Question type: Form Note Table Flowchart Summary completion
Question type: Sentence completion
Question type: Short answer questions
Question type: Map/ Plan/ Diagram labelling
Question type: Multiple choice
Question type: Matching`)},
  {id:'ldw', kind:'dictw', name:'Luyện nghe chính tả từ vựng', t:L(`
Noun
Verb
Adjective/adverb
Plural
Numbers and letters
Money/currency
Address
Date
Profession
Phrases
Swallowing/alliteration
Long words
Pronunciation
Swallowing
Map/Direction`)},
  {id:'ldt', kind:'dicts', name:'Luyện nghe chính tả theo chủ đề (cơ bản - nâng cao)', t:L(`
Everyday
Living Spaces
Pastimes and Fun
Trips and Vacations
Meals and Eating
Getting Around Town
Careers and Learning
Staying Healthy
Words and Communication
Science and Technology
Family and Friends
Buildings and Places
School and Jobs
Eating and Drinking
Shopping and Spending
Free Time
Celebrities and Media
Nature and Wildlife
Cities and Structures
Relaxing and Playing
News and Media
Travel and Transportation
Companies and Careers
The Environment
Schools and Studying
Celebrations and Traditions`)},
  {id:'ltest', kind:'testdict', name:'Luyện nghe chính tả đề IELTS', t:listeningTests},
  {id:'lprac', kind:'practiceL', name:'PRACTICE ZONE', t:['Luyện đề tổng hợp']},
  {id:'lfix', kind:'fixL', name:'Chữa đề IELTS chi tiết', t:fixList('Listening')},
  {id:'lvoc', kind:'vocab', name:'Tổng hợp từ vựng theo chủ đề', t:L(`
Daily Life and Social Activities
Job Seeking and Work
Tourism and Visits
Urban Planning and Infrastructure Construction
Cultural and Historical Exchange
Nature and Environmental Protection
Business and Humanities Studies
Education and Learning
Food and Health
Technology and Natural Sciences`)}
 ]},
 {id:'p3', short:'Speaking', name:'Phần 3 · Speaking', mods:[
  {id:'snd', kind:'sound', name:'Nguyên âm (Vowels) và phụ âm (Consonants)', t:SOUNDS},
  {id:'str', kind:'text', name:'Trọng âm (Stress)', t:L(`
Giới thiệu về trọng âm
Giới thiệu về trọng âm từ và hậu tố
Danh từ và động từ
Can với can’t
Trọng âm trong từ chỉ số`)},
  {id:'rhy', kind:'text', name:'Nhịp điệu (Rhythm) và cụm từ diễn tả ý tưởng (Thought groups)', t:L(`
Giới thiệu về cụm từ diễn tả ý tưởng và nhịp điệu
*Cụm từ diễn tả ý tưởng và ngắt nghỉ
Từ nhấn mạnh và sự nhấn mạnh
Từ chỉ nội dung và từ chức năng
Việc giảm nhẹ trong phát âm
Tương phản và làm rõ
Giới thiệu thông tin mới
Làm nổi bật thông tin
Phong cách và giọng điệu
Tốc độ nói`)},
  {id:'into', kind:'text', name:'Ngữ điệu (Intonation)', t:L(`
Giới thiệu về ngữ điệu
Sự chắc chắn và sự không chắc chắn
Những dạng câu hỏi có/không
Yêu cầu làm rõ
Câu hỏi mở và câu hỏi đóng
Câu hỏi đuôi
Các dạng câu hỏi wh`)},
  {id:'link', kind:'text', name:'Liên kết (Linking) và nối âm (Connected speech)', t:L(`
Giới thiệu về liên kết và nối âm
Liên kết phụ âm với phụ âm
Nối phụ âm với nguyên âm
Nuốt âm: đơn giản hóa các cụm phụ âm
Hiện tượng đồng hóa âm: khi hai âm thanh kết hợp với nhau`)},
  {id:'sguide', kind:'text', name:'Hướng dẫn làm bài IELTS Speaking Test', t:L(`
Tổng quan về IELTS Speaking
Hướng dẫn trả lời Part 1
Hướng dẫn trả lời Part 2
Hướng dẫn trả lời Part 3`)},
  {id:'sp1', kind:'p1', name:'Part 1 topics', t:P1_TOPICS},
  {id:'sp2', kind:'p2', name:'Part 2+3 topics', t:P2_TOPICS}
 ]},
 {id:'p4', short:'Reading', name:'Phần 4 · Reading', mods:[
  {id:'rguide', kind:'text', name:'Phương pháp làm các dạng câu hỏi trong IELTS Reading', t:L(`
Tổng quan bài thi IELTS READING ACADEMIC
Reading skill: Skimming
Reading skill: Scanning
Reading skill: Identifying keywords
Reading skill: Identifying paraphrase
Reading skill: Predicting answers
Question type: Summary/Note/Table/Flow-chart Completion
Question type: Diagram labelling
Question type: Sentence completion
Question type: Short-answer questions
Question type: True/False/Not Given & Yes/No/Not Given
Question type: Multiple choice questions
Question type: Matching sentence endings
Question type: Matching features
Question type: Matching Information
Question type: Matching headings`)},
  {id:'rvoc', kind:'notebook', name:'Từ vựng IELTS Academic Reading', t:readingVocab},
  {id:'rprac', kind:'practiceR', name:'PRACTICE ZONE', t:['Luyện đề tổng hợp']},
  {id:'rfix', kind:'fixR', name:'Chữa đề IELTS chi tiết', t:fixList('Reading')},
  {id:'rtv', kind:'vocab', name:'Tổng hợp từ vựng theo chủ đề', t:L(`
History and Archaeology
Technology and Development
Language and Education
Business and Economy
Plants
Animals
Nature and Environmental Protection
Medical Care and Health
Psychology and Social Behavior
Culture and Art`)}
 ]},
 {id:'p5', short:'Writing', name:'Phần 5 · Writing', mods:[
  {id:'w1g', kind:'text', name:'Hướng dẫn làm Task 1', t:L(`
Giới thiệu Writing Task 1
Các tiêu chí chấm điểm
Các bước làm bài chung
Dạng bài Graph with a Trend
Dạng bài Comparative graph
Dạng bài Mixed Charts
Dạng bài Process
Dạng bài Map`)},
  {id:'w2g', kind:'text', name:'Hướng dẫn làm Task 2', t:L(`
Giới thiệu Writing Task 2
Luận điểm và cách triển khai luận điểm
Viết bài luận Task 2 hoàn chỉnh
Các lỗi về Task Response
Các lỗi về Coherence & Cohesion
Các lỗi về Lexical Resource
Các lỗi về Grammatical Range and Accuracy
Các bước làm bài
Dạng bài Opinion
Dạng bài Positive/Negative
Dạng bài Discussion
Dạng bài Advantages/Disadvantages
Dạng bài Two-Part Question`)},
  {id:'w1t', kind:'text', name:'TASK 1: Các dạng câu hỏi', t:L(`
Task 1: Table
Task 1: Line Graph
Task 1: Bar Graph
Task 1: Pie Chart
Task 1: Multiple Tables/ Graphs/ Charts
Task 1: Process/ Diagram
Task 1: Map`)},
  {id:'w2t', kind:'text', name:'TASK 2: Các dạng câu hỏi', t:L(`
Task 2: Opinion
*Task 2: Cause/Solution
Task 2: Positive/Negative
Task 2: Multi-Part
Task 2: Discussion
Task 2: Advantage/Disadvantage`)},
  {id:'w2c', kind:'w2topic', name:'TASK 2: Chủ đề thường gặp', t:L(`
Task 2: Animals
Task 2: Art
Task 2: Business
Task 2: Character & People
Task 2: Crime & Punishment
Task 2: Economy & Money
Task 2: Education
Task 2: Family
Task 2: Environment
Task 2: World Issues
Task 2: Health
Task 2: Internet & Computers
Task 2: Language
Task 2: Leisure
Task 2: Media & TV
Task 2: Music
Task 2: Society
Task 2: Science & Space Exploration
Task 2: Technology
Task 2: Tourism
Task 2: Transport
Task 2: Water
Task 2: Work
*Task 2: Advertising
Task 2: Buildings & Housing
Task 2: Food`)},
  {id:'wprac', kind:'practiceW', name:'PRACTICE ZONE', t:['Luyện đề tổng hợp']}
 ]}
];
window.T = {}; /* lesson content, filled by c-*.js: T[modId] = [ ... aligned with titles ... ] */
}
