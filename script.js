/* ============================================================
   EDIT YOUR CONTENT HERE
   Each prompt has:
   - prompt:   the question from class. Leave it as "" to hide it.
   - title:    your piece's title
   - subtitle: optional line shown under the title. Leave it as "" to hide it.
   - pages:    two pages. Each page has its own image and text.
       image:   a file path like "images/prompt1-a.jpg" (put photos in the images folder),
                or null to show a colored placeholder.
       caption: a short line shown at the bottom of the image, like "My grandma's kitchen, 2019".
                Leave it as "" for no caption.
       text:  your writing for that page, between backticks.
              Each new line is a new line on the page. Leave a blank line between paragraphs.
              <strong>bold</strong> and <em>italic</em> work inside the text.
   Page 1 shows the title. Page 2 continues the piece.
   You can add a third page to any prompt by adding another { image, text } block.
   If a page has more text than fits, readers can scroll inside that page.
   ============================================================ */
const entries = [
  /* ---------------- Prompt 1 ---------------- */
  { prompt: "", title: "Several Art Mediums, One Purpose", subtitle: "",
    pages: [
      { image: "images/prompt1-a.jpg", caption: "Me drawing and writing. This was for a class assignment, but I was excited to apply my drawing and writing skills for school.", text: `I have several art mediums that I enjoy in my free time including drawing, painting, writing, video editing, building things (like in code), and designing.

I taught myself drawing and painting growing up. Because I had access to technology at such a young age, I was able to learn through videos online on YouTube and other places, and I learned even more through my own experimentation in my free time. In a way, the internet and my own curiosity were my first mentors. I learned coding and designing through my coursework at my college, the University of San Francisco, where my professors gave me all of the tools I needed to succeed. When I have free time, I enjoy creating my own projects with the skills and tools I have learned throughout my life, especially in my academic career.

Writing has always been the one that has stuck with me, more specifically journaling. I’m not an incredibly strong writer, and if anything, professional writing stresses me out because I feel like it needs to be perfect, but I don’t know what perfect looks like. However, despite this, being able to pick up a pen and put ink on paper that represented my emotions, feelings, and thoughts without any creative constraints or criticism of my writing style felt good. It allowed me to put into words what I was feeling and to better understand my emotions and myself as my own being. I still use this today when I have deeper talks with my boyfriend, friends, or family because it helps me organize my thoughts and what I’m feeling.` },
      { image: "images/prompt1-b.jpg", caption: "Painting I spent hours creating for my boyfriend as a Christmas gift.", text: `My art honors my heritage and history because it reflects the values my family raised me with. My family, both immediate and extended, has always valued hard and dedication work highly, and I carry that mindset with me into every art medium I have, whether it’s spending hours teaching myself a new drawing technique or debugging code late at night. My art has also been a tool for creating gifts for my loved ones. I enjoy using my skills to give back to the people I love: my family, friends, and boyfriend, who I believe make me the person I am. Giving back is something I learned from them.

At the same time, my art rebels against my heritage and history. I come from a family that tend to bottle up their emotions and don’t pay much attention to mental health. This is very common in Mexican culture, and from what I’ve noticed in our readings and from my friends (from other cultural backgrounds) experiences, it happens in other cultures as well. My family values a strong work ethic and tends to dismiss health issues, both mental and physical. My art, especially my journaling, works the exact opposite way. It gives me a space to let my feelings out instead of holding them in, which is something new in my family.

I believe my art is a reflection of my stages of life. It went from doodling fun characters I made up as a child, to more sophisticated drawings and paintings as an angsty teenager, to designing and coding software as I navigated my education. Even as the mediums changed, the purpose stayed the same: to express who I am and to share that with the people I love.` },
    ] },

  /* ---------------- Prompt 2 ---------------- */
  { prompt: "", title: "If You Want to Know What We Are", subtitle: "",
    pages: [
      { image: "images/prompt2-a.jpg", caption: "My friends from high school who shaped my 'we' the most.", text: `If you want to know what we are, look at the people I keep close: my family and the close friends I’ve gathered from all walks of life, including from middle school, high school, college, my university courses, school organizations, and multiple jobs. The members of my “we” are compassionate, witty, and smart. They take pride in being authentically themselves while still being considerate of other people.

If you want to know what we are, know that my friends are people I choose to stay close with, for a reason. With family, you can’t choose who you are related to, so I take this into consideration when making friends. I have unfortunately crossed paths with people I did not take pride in being friends with, nor in considering part of my “we,” which is why I try to be careful about who I let in.

The friends who shaped my “we” the most are the ones I became close to in high school (during important, developmental years). These friends taught me that it’s okay to be open with your emotions and to be authentically yourself without taking a second to think about what others might think, so long as it does not hurt others. We would have deep conversations, wanting to genuinely know each other, and I reciprocated that. Today, the majority of my closest friends are students like me, working every single day and pursuing their careers while staying true to themselves and their morals. What we love most is catching up, even after months apart with our busy schedules as we go further into adulthood, whether that means grabbing a drink at the local dive bar or doing crafts together. What we take pride in is showing up for each other, whether that means celebrating a win or sitting through a difficult night together.` },
      { image: "images/prompt2-b.jpg", caption: "My immediate family (top image) and my extended family (bottom image).", text: `If you want to know what we are, look at my family. My “we” includes my twin sister, who is also in college, my younger brother, who is still in elementary school, my parents, and my extended family. My parents both work for the State of California. Even though they’ve expressed to me that it isn’t entirely their “dream job,” they take pride in their work because it allows them to provide for our family, especially through the state’s great health benefits, and it will one day allow them to retire. Despite what I said about not being able to choose who you are related to, I still hold my family near and dear to my heart. I keep in touch with them through calling, spending time together, and showing up for the moments that matter the most. In Mexican culture, we are taught to remember that “familia es todo,” family is everything. Even when we face difficult barriers along the road, I still choose closeness, and I try to remember what I learned from my friends in high school: to be compassionate, to be understanding, to communicate, and to be authentically yourself.

If you want to know what we are, we are the people who chose each other and the people who were given to each other, and we keep choosing each other anyway.` },
    ] },

  /* ---------------- Prompt 3 ---------------- */
  { prompt: "", title: "What I Know, What I Don’t", subtitle: "",
    pages: [
      { image: "images/prompt3-a.jpg", caption: "Me with my dad (top image) and me with my mom (bottom image).", text: `I don’t know why my father didn’t go to college. He has never spoken about it, and I still wonder about it. If I brought it up, I think he would give me a short answer like “I wasn’t good in school,” but I know there’s something deeper.

I don’t know why my father doesn’t share stories from when he was younger. I wonder if it’s because of how little time we spend together while I’m in San Francisco, or because I’m a girl. He has told my boyfriend stories from his adolescence I’ve never heard.

I don’t know if my father will ever be close with his family again. He cut off communication around the time his dad passed, after he had cared for him in his final year, and it unfortunately stirred family conflicts. Now he only sees them at funerals. I wonder if they will ever have that deep of a conversation about staying in touch and looking past any kind of wrongdoings or differences.

I know my father shows love through quality time. When I am feeling down, he notices this and takes me to run errands with him and go to shops we used to go to when I was younger. He doesn’t say he loves me, but I know this is how he says it.

I know my mother holds me to a high standard with school because of what she faced at my age. She started college after high school, but her father was an alcoholic, and she had to leave to care for him and his restaurant. Years later, after having my sister and me, she went back and finished her degree when we were around 8.` },
      { image: "images/prompt3-b.jpg", caption: "Throwback photos that my family sent me recently.", text: `I don’t know what my mother’s actual dreams were. She studied communications, probably because it was one of the easier majors to pursue while raising two little twin girls. She never talks about what she really wanted. I wonder, maybe her upbringing never gave her the space to imagine it? Maybe she would have pursued becoming a lawyer or a doctor, like what she always told me to pursue when I was younger?

I know my mother still believes family is everything. Despite what her parents put her through, she sees them all the time and does all she can for them.

I know my grandpa on my dad’s side was loving and well thought of. He served the church, and many people came to his celebration of life. I remember him saying “beep-beep!” as he walked past my room with his walker.

I know my grandpa on my mom’s side holds hard work above all. He came from Mexico and started from the ground up, earning his citizenship and building multiple restaurants of his own. He always reminds me how lucky I am to pursue an education, especially in such a beautiful city as San Francisco. I know he motivates me to do the best I can in all of my endeavors.

I know my grandma on my mom’s side spreads love through her cooking: tamales, enchiladas, lasagna, fudge, etc.

I know my family doesn’t keep many artifacts. Our history mostly lives in old photos and Facebook memories my parents send, saying “x years ago.”

I don’t know all of my family’s stories, and some I may never hear. But I know the silences are part of our history too, and I know I want to keep asking.` },
    ] },

  /* ---------------- Prompt 4 ---------------- */
  { prompt: "", title: "A Recipe for Saying How You Truly Feel", subtitle: "",
    pages: [
      { image: "images/prompt4-a.jpg", caption: "Some of the high school friends who taught me it's okay to be open.", text: `<strong>Serves:</strong> one daughter and her past/future generations
<strong>Prep time:</strong> 21 years
<strong>Cook time:</strong> the future to come

<strong>Ingredients:</strong>
• 1 journal, any size
• 1 pen with enough ink for the stuff no one wants to say aloud
• 2 cups of fearlessness
• A good amount (handful) of high school friends who taught me it’s okay to be open
• 1 father who shows love through time spent together and showing up for others
• 1 mother who has carried a lot throughout her life, more than she’d like to admit
• 3 generations of hard work, the kind of hard work where they don’t stop to rest or take a break
• A spoonful of “familia es todo” (Family is everything)
• A sprinkle of fear, which is added whether you like it or not` },
      { image: "images/prompt4-b.jpg", caption: "Thanksgiving family photo, showing generations of hard workers.", text: `<strong>Instructions:</strong>
1. Start with what you already have and lay out the multiple generations of hard work and the tendency to bottle things up. Don’t disregard or throw these away. They are the base, similar to the masa that holds the tamale together.
2. Take out your journal and pour out EVERYTHING you are feeling without any measurements. Don’t worry if it’s messy because no one is grading this and no one is critiquing this.
3. Let it rest overnight, and then carefully read over it, taking it all in. You will find that you’re able to understand yourself as a person and your feelings better than you did the night before.
4. Fold in your friends and let them ask the deep, uncomfortable questions. Provide honest answers and reciprocate by asking them back.
5. Bring it home to your family and loved ones. Do keep in mind that this is the hardest step, because your family may not be used to this flavor and find it unusual. Start with the smaller things, the way my father does with a trip to a shop we used to go to frequently when I was younger. Let the silence sit in and with you for a while.
6. Wrap each feeling and make sure to be careful, similar to the way my grandma wraps her tamales meticulously and attentively with both patience and deep love. Make sure you also aren’t rushing, because something wrapped too quickly can fall apart easily.
7. Steam very, very slowly. Notice that some conversations can take hours; others can take years! Check in often, but be sure not to lift the lid too soon.
8. Serve warm at the table with everyone together in one setting.

<strong>Outcome:</strong>
At first, it may taste weird to the family whom raised you because they grew up on a different recipe, one which told them to keep working, be quiet about their feelings, and to be resilient. Despite it’s different taste, you’ll notice that after a serving, they ask for more. Maybe your mother tells you what she would have truly pursued in college had she had more options. Or maybe your father tells you a story you’ve only heard secondhand. Do note that this recipe does not replace the old one; it sits close by on the table, and is passed on for generations.` },
    ] },

  /* ---------------- Prompt 5 ---------------- */
  { prompt: "", title: "Maravilloso", subtitle: "",
    pages: [
      { image: "images/prompt5-a.jpg", caption: "Another photo of my extended family and I. Despite our busy schedules and some of us living far, we still manage to come together and celebrate holidays, birthdays, milestones etc.", text: `If you walked into my family’s house during a family gathering, you might not see anything you’d consider “special”. You would walk in and be greeted with the sighting of my little brother playing his virtual reality games with a headset way too big for his head. You would hear a football game on the TV and several conversations happening all at once. You would see foil-covered trays lined up across the kitchen counter, with the delicious food my family spent hours preparing. You might think it’s just another normal family get-together, but I have learned that maravilloso isn't just what you observe; it is how you observe it and think about it.

Go into the kitchen, and you’ll see my grandma and her sisters move around each other like they have done this their whole lives, and that’s because they have. The tamales, the beans, the rice, and sometimes the fudge too. My grandma does not say “I love you” often, but she has been saying it all morning with her hands and hard efforts to make every dish with love. Every dish is a way of telling us we are worth all of the hard work.

Now look at my mom and notice that she never seems able to sit still. She goes from room to room, setting up decor and chairs and tables, greeting people, making conversation with everyone, all just to make sure everyone has what they need. She grew up through things no child should have to go through, and yet she still shows up for this family every time and wouldn’t have it any other way. Some people would see a good, but busy, host. I see someone who believes familia es todo and continues to prove it every day.

Look at my dad, quiet on the couch, watching the game with the other men in the family. He does not say much or even show much expression on his face, but knowing my dad, this is how he loves: by being there and by spending the time.` },
      { image: "images/prompt5-b.jpg", caption: "My grandma, great aunts, and great grandma.", text: `Look at my cousins, a little older than me, some much more than others, all at different places in their lives. We catch up between bites and laugh about things only we would understand.

Look at my great-aunts and great-uncles, asking me how school is going. They are part of the older generations and some of the only ones left in my family who speak Spanish FLUENTLY (accounting for those who are well with Spanglish). I am third generation, and unfortunately the language did not make its way down to me. When I notice this, it sometimes feels like a great loss, similar to a door that I cannot open, but hope to be able to unlock one day.

But look at the counter again and notice that the language may have stopped passing down, but the recipes and love did not. Every tamale my grandma makes carries something her mother taught her, like the tamales with an olive in the middle. We may not speak it, but we still continue to eat it, share it, and pass it down through generations. Food became the language my family never stopped speaking, and I hope they never do.

My family does not talk about their feelings very much, and they do not keep many artifacts, but maybe they don’t need to. The evidence is all over the kitchen counter wrapped in corn husks and foil, and in the plates of my family members.

That is the maravilloso in my family. It was always there, and reflecting now, I realize I just had to learn how to see it that way.` },
    ] },

  /* ---------------- Prompt 6 ---------------- */
  { prompt: "", title: "The People Who Showed Up", subtitle: "",
    pages: [
      { image: "images/prompt6-a.jpg", caption: "Friends I made at my internship this summer.", text: `My chosen family comes from the various walks of my life. Some are longtime friends from middle school and high school. Our lives get so busy that we can go months without talking, but when we finally catch up, it feels like no time has passed at all. Some are people I’ve met at my jobs, especially the older staff, who I can always go to for advice from a perspective I don’t get often from people around my age. Some are friends from my courses at the University of San Francisco. As we struggle through our academically rigorous classes, we persevere together with resilience and uplift one another. Some are the friends I’ve lived with throughout my time at college, and some are friends from other communities I’ve joined, like university clubs.

I didn’t decide they were my family all at once; it just happened slowly through the moments when they showed up for me and I showed up for them. Like, a late night studying for an exam none of us felt ready for and thought we might fail or thought we might be “cooked”. A piece of advice when I didn’t know what to do next and felt “stuck.” A friend who noticed and could tell something was off before I even said a word about how I was feeling. Over time, I realized these were the people I wanted to go to first, whether I had good news or bad news. My chosen family is made of people who share a similar lifestyle with me, like academics, work, and a focus on our careers, but more importantly, they share a similar perspective on life and share similar morals. They take pride in being authentically themselves, and they are considerate of the people around them.` },
      { image: "images/prompt6-b.jpg", caption: "Some of my friends, whom I consider my chosen family.", text: `What makes my chosen family different from my biological family is the things that we talk about. My family loves me, and I know this for certain, but they show it through actions instead of words. They tend to bottle up their feelings, and conversations about mental health or any sort of struggles don’t happen very often at home, almost as if being vulnerable is the worst thing in the world. With my chosen family, I can say exactly how I’m feeling. Like, I can tell them when I’m stressed about school, unsure about my future, or going through something hard, and they listen to every word I say without dismissing it. We talk about the things my family usually keeps quiet about.

In Lysley Tenorio’s story, Erica’s chosen family in San Francisco becomes her lifeline and the people she decides she can be her true, authentic self around without judgment. My situation is different from hers because my family has never rejected me or pushed me out, but I can understand what it means to find people who allow you to be fully yourself with no punishment.

I want to note that this does not mean my chosen family replaces my biological family. Rather, they fill in the spaces my family doesn’t quite know how to fill in (yet, at least I hope). Between the two, I have people who show me love through actions and people who show me love through words, and I’m lucky to have both.` },
    ] },

  /* ---------------- Prompt 7 ---------------- */
  { prompt: "", title: "A Different Door", subtitle: "",
    pages: [
      { image: "images/prompt7-a.jpg", caption: "My mom and I when we were younger.", text: `<strong>Mom:</strong>
I want you to go to grad school, and I want you to do it as soon as you can. I know you’re tired and I know your internship is going well, and I am so so so proud of you especially because they want to keep you after you graduate. But I need you to really think about a master’s degree and not give up on school now.

When I finished high school, I wanted to go to college like everyone else. Then my dad’s alcoholism got worse gradually, and someone had to take care of him and his restaurant. By the time I went back, I already had you and your twin sister. Juggling having two little twin girls at home while being in college was not easy, and this is why I didn’t finish until you were 8. After that, I told myself I would go back for my master’s. As life became more difficult, I continued saying “next year” so many times that it started to feel far away until it felt impossible.

I don’t want that for you. Life gets so incredibly busy. Bills come, jobs get comfortable, difficult events will inevitably hit you, and before you know it or realize it, the door you thought would stay open has closed. You have the chance to keep going right now, while you’re young and nothing is holding you back. I just want you to be successful, and I want you to take advantage of the opportunities you have now that I did not.` },
      { image: "images/prompt7-b.jpg", caption: "Me with my section coworkers at my internship/job that I am incredibly grateful for.", text: `<strong>Me:</strong>
Mom, I hear and understand you, more than you realize. I do want to go back to school and intend to do so. I’m not saying never, I’m saying not just yet.

I’m burnt out. I’ve spent almost my whole life in school, and right now I need a step back. I got an amazing job in my field and they want me to stay full-time. I want to take that opportunity and use the degree I worked so hard for to pay off my loans and figure out what I want to study before I commit to more school and more loans.

I know you’re scared that if I wait, I’ll never go back, the way it happened to you. But I’m not waiting because life got in the way. I’m choosing this on purpose, and I have a plan.

I think Dad wants the same thing you do, for me to go further than he did, even if he doesn’t say it. I intend to do this.

What I want for myself is a successful career that lets me travel and explore the world. You know we didn’t get to travel much growing up, and I want to see various countries like Japan, Greece, Switzerland, Egypt, and so, so, so many more. I want to meet people from all walks of life and really live out my twenties. Then, in my thirties, I want to have kids and give them an amazing childhood, with everything I’ve learned from you and my life, and have a career strong enough to support them.

So I need you to trust me, Mom, and know that I’m not saying never, I’m just saying not right now.` },
    ] },

  /* ---------------- Prompt 8 ---------------- */
  { prompt: "", title: "The Day", subtitle: "",
    pages: [
      { image: "images/prompt8-a.jpg", caption: "A picture of me at work, that I thought was fitting for the story.", text: `The day starts before I am ready for it and before I am fully awake without crusties in my eyes. My alarm goes off, and before my feet touch the floor, I already have a list of all the events/tasks I need to do for the week: class, work, the internship, emails I haven’t answered, an assignment to start on that’s due in the following days. I scroll through the news, and it is heavy, the kind that makes you feel like you’re slowly losing hope in the world. The world feels like it is on fire, and I am still expected to show up and perform my best, just like my grandpa taught me.

But the light comes through my window anyway. My roommate has already made coffee, Cinnamon Toast Crunch-flavored, and she leaves some for me.

At noon, I am tired in a way sleep doesn’t fix. I have spent almost my whole life in school, and some days I feel like I am getting sick from the stress and exhaustion. I wonder if I am doing enough, if I am doing too much, if any of it matters with everything going on in the world.

But a friend from high school texts me out of nowhere, and we pick up right where we left off, as if no time has passed at all.

In the afternoon, I sit at my desk at the internship and solve a problem I couldn’t solve last week. No one claps, and no one notices. But I notice. I think about my mom, managing studying to get her degree and taking care of two little twin girls, and I know she would be proud.` },
      { image: "images/prompt8-b.jpg", caption: "Another Facebook memory of me as a baby that my family sent me recently.", text: `In the evening, my phone buzzes. It is my parents, sending a Facebook memory from years ago: my sister and me, small and smiling, with no idea what was coming. I miss being that young and having no worries, other than whether or not Santa could get me all of the items on my Christmas list. But I am grateful someone captured that memory for me to be able to look back on all these years later.

At night, the dark comes back just like it always does. The worries, the news, the things I can’t fix. Some nights I miss home. Some nights I miss living with my family and getting to talk to them daily, and some nights I miss not worrying about making dinner.

But I open my journal. I put ink on the page, and the heavy things get a little lighter once they have somewhere to go other than my mind. I remember my grandma’s warm, delicious meals at the last family gathering. I remember my dad taking me to that store we used to go to when I needed it the most. I remember that I am loved, even by people who don’t always say it.

The dark times are real, and I can’t ignore them, and I can’t pretend they aren’t real. But so are the small things: the coffee, the text, the photo, the memories, the ink on the page. They don’t fix everything, but they remind me of the things that I have and am so grateful for. They keep me going until the bright light from my window wakes me up and the next day begins.` },
    ] },

  /* ---------------- Prompt 9 ---------------- */
  { prompt: "", title: "Mosaic", subtitle: "",
    pages: [
      { image: "images/prompt9-a.jpg", caption: "My grandpa, who came to the U.S. from Mexico and built his restaurant from the ground up.", text: `My official documents tell a simple story. My birth certificate gives my name, a date, a place, and the names of my parents. My student credentials say I am a Computer Science major with a UX/UI minor at the University of San Francisco. My transcript lists classes and grades. My resume lists work experience, skills, and projects. Every box is filled in, and none of it is wrong, but none of it is the whole picture of who I am as a person. Here are the pieces these leave out:

<strong>Ancestry:</strong> I am third generation, and I don’t speak Spanish. But my last name still carries where we came from, and my grandma’s tamales still taste like it.

<strong>History:</strong> My grandpa came from Mexico and built a restaurant from the ground up. My mom gave up college to care for her father, then went back years later with two little twin girls at home. My history is a line of people who worked hard so I could be the first to choose.

<strong>Community:</strong> My chosen family comes from every part of my life: middle school and high school friends I can go months without seeing, coworkers who give me great advice, classmates who struggle through the most challenging courses with me, and the friends I’ve lived with. They are the people I can talk to about what my family keeps quiet.

<strong>Place:</strong> Sacramento made me, but San Francisco is where I have learned to be independent and learned more about myself and my goals.

<strong>Gender:</strong> I am a woman in computer science, a field where I am often outnumbered. I sometimes wonder if being a daughter is why my father doesn’t share his stories with me. Being a woman shapes what I am told and what I have to fight to hear.` },
      { image: "images/prompt9-b.jpg", caption: "Me on a walk with my friend in Sacramento. I enjoy going on walks, looking at the trees, and reflecting.", text: `<strong>Nature:</strong> When in Sacramento, because it is the City of Trees, there are beautiful trees everywhere, especially in the fall as they begin to change color. I enjoy going on walks here to gather my thoughts or take a step away from the work/school/future/etc. stressors. In San Francisco, I take a walk to Golden Gate Park, and sit on the grass and journal to get all of my feelings out of my head and onto a piece of paper with ink.

<strong>Myth and ritual:</strong> Our rituals are family gatherings: the kitchen full of my grandma and her sisters, the football game on TV, my mom moving from room to room. They aren’t written down anywhere, but we keep them.

<strong>Spirituality and religion:</strong> I grew up going to Catholic middle school and high school. Religion was an integral part of my upbringing, especially being Mexican, and I often practice it today. I want to be better about practicing it daily.

<strong>Dreams:</strong> I want to travel the world and live out my 20s with all kinds of experiences and stories. I want a career that takes me around the world, and one day, children I can give an amazing childhood to and tell all of my stories.

<strong>Storytelling:</strong> My journal is where all of these pieces come together. It is the one document I wrote myself.

My official documents and my mosaic do meet in places. My name is on both. My transcript is proof of the education my parents supported me in pursuing. My resume shows the hard work my grandpa taught me to value. The documents are the outline, and the mosaic is everything that fills it in.` },
    ] },

  /* ---------------- Prompt 10 ---------------- */
  { prompt: "", title: "Text Me When You Get Home", subtitle: "A Litany for a Family That Doesn’t Say It",
    pages: [
      { image: "images/prompt10-a.jpg", caption: "My boyfriend and I during a beautiful Sacramento sunset.", text: `Text me when you get home, my mom says, every time I leave, every time I take the train back to San Francisco, every time I hang up the phone.
Text me when you get home means I love you, in the only way my family knows how to say it.
Text me when you get home means I worry about you in the city, even though you are an adult and I can trust that you make the right choices.
Text me when you get home means I left home once too, to take care of my father, and I never got to leave for myself.
Text me when you get home means go to grad school, but also, be safe while you figure it out.

Text me when you get home, I tell my twin sister, when she goes back to her college in Los Angeles, a whole life separate and away from mine.
Text me when you get home means I miss sharing a room with you, even the parts I complained about.
Text me when you get home means we started this life at the same time, and I want us to keep going together and maintain a good and healthy relationship, despite our differences and arguments.

Text me when you get home, I tell my dad after he drops me off in San Francisco.
Text me when you get home means tell me a story sometime, one you have only told other people.` },
      { image: "images/prompt10-b.jpg", caption: "A beautiful view of the Golden Gate bridge while on my drive back to Sacramento from my second home, San Francisco.", text: `Text me when you get home, I will tell my little brother one day, when he is old enough to leave.
Text me when you get home means I hope you never stop playing your games, and I hope you never stop calling.

Text me when you get home, I tell my friends, after drinks, after crafts, after catching up like no time has passed.
Text me when you get home means you are my chosen family, and I need to know you made it.
Text me when you get home means the city is big, but we are not alone in it.

Text me when you get home, my grandma says, handing me food packed neatly in tupperware for the road.
Text me when you get home means take some with you. There is always more.

Text me when you get home, my great-aunt says, in Spanish I only half understand.
Text me when you get home means I don’t need every word to know what this is.

Text me when you get home, I whisper to myself, on the nights I am burnt out and far from everyone.
Text me when you get home means rest. It means you did enough today.
Text me when you get home means wherever you are going, someone is waiting to hear that you made it.

Text me when you get home.

<em>I’m home.</em>` },
    ] },
];

/* Placeholder art palettes, used when image is null */
/* Each set is [sky, sun, land], built from the site palette:
   #1F2A3A ink, #2E4A7D ink blue, #C98B8B rose, #FBF8F1 paper, plus soft tints of each */
const palettes = [
  ["#c9d4e6","#c98b8b","#2e4a7d"], ["#efe6dc","#2e4a7d","#1f2a3a"], ["#e9d3d0","#fbf8f1","#2e4a7d"],
  ["#2e4a7d","#f2e3c9","#1f2a3a"], ["#dfe5ee","#c98b8b","#5a6f94"], ["#f1dede","#2e4a7d","#c98b8b"],
  ["#1f2a3a","#fbf8f1","#2e4a7d"], ["#e4dccd","#c98b8b","#3b4f6e"], ["#c98b8b","#fbf8f1","#1f2a3a"],
  ["#cdd8ea","#f2e3c9","#2e4a7d"]
];
function placeholderArt(i, p) {
  const [sky, sun, land] = palettes[i % palettes.length];
  const x = 30 + ((i * 13 + p * 25) % 45);
  const horizon = p === 0 ? 58 : 68;
  return `radial-gradient(circle at ${x}% ${32 + (i*7)%18}%, ${sun} 0 9%, transparent 9.5%),
          linear-gradient(180deg, ${sky} 0 ${horizon}%, ${land} ${horizon}% 100%)`;
}

/* Flatten prompts into a list of spreads (one spread = image left + text right) */
const spreads = [];
entries.forEach((e, i) => e.pages.forEach((pg, p) => spreads.push({ i, p, total: e.pages.length, ...pg })));

const book = document.getElementById("book");
const N = spreads.length;
const leaves = [];

function imagePage(s, side) {
  const sp = spreads[s], e = entries[sp.i];
  const inner = sp.image
    ? `<img src="${sp.image}" alt="Image for ${e.title}, page ${sp.p + 1}">`
    : `<div class="art" style="background:${placeholderArt(sp.i, sp.p)}"></div>`;
  const label = sp.caption || (sp.image ? "" : `Prompt ${sp.i+1} · image ${sp.p+1}: add your photo`);
  const tag = label ? `<span class="tag">${label}</span>` : "";
  return `<div class="face ${side} img-page">${inner}${tag}<span class="folio">${s*2 + 1}</span><div class="shade"></div></div>`;
}
function textPage(s, side) {
  const sp = spreads[s], e = entries[sp.i];
  const num = String(sp.i+1).padStart(2,"0");
  const head = sp.p === 0
    ? `<span class="num">Prompt ${num}</span>
       <h2>${e.title}</h2>
       ${e.subtitle ? `<p class="subtitle">${e.subtitle}</p>` : ""}
       ${e.prompt ? `<p class="prompt">${e.prompt}</p>` : `<hr class="rule">`}`
    : `<span class="num">Prompt ${num} · continued</span>
       <h3 class="cont-title">${e.title}</h3>`;
  return `<div class="face ${side} poem-page">
      <div class="poem-scroll">
        ${head}
        <p class="poem">${sp.text}</p>
      </div>
      <span class="folio">${s*2 + 2}</span>
      <div class="corner"></div>
      <div class="shade"></div>
    </div>`;
}
function endPage(side) {
  return `<div class="face ${side} plain-page">
      <div><p class="big">Thank you for <em>entering my world.</em></p>
      <span class="small">The end</span></div>
      <div class="shade"></div>
    </div>`;
}

/* Build: static left page = first image. Leaf k: front = text of spread k, back = image of spread k+1 (or end page). */
book.insertAdjacentHTML("beforeend", `<div class="page-base left">${imagePage(0, "left-side")}</div>`);
book.insertAdjacentHTML("beforeend", `<div class="page-base right"><div class="face plain-page"><div><p class="big">Text me when you get home.</p><span class="small">I'm home</span></div></div></div>`);
for (let k = 0; k < N; k++) {
  const leaf = document.createElement("div");
  leaf.className = "leaf";
  leaf.innerHTML = textPage(k, "front right-side") +
    (k < N-1 ? imagePage(k+1, "back left-side") : endPage("back left-side"));
  book.appendChild(leaf);
  leaves.push(leaf);
}
/* Click: right half flips forward, left half flips back (scrolling inside a page doesn't flip it) */
book.addEventListener("click", (ev) => {
  if (window.getSelection && String(window.getSelection()).length) return; // selecting text
  const r = book.getBoundingClientRect();
  if (ev.clientX - r.left > r.width / 2) next(); else prev();
});

let current = 0; // number of flipped leaves
function layer() {
  leaves.forEach((l, k) => {
    if (l.classList.contains("turning")) return;
    l.style.zIndex = k < current ? 100 + k : 100 + (N - k);
  });
}
function turn(leaf, toFlipped) {
  leaf.classList.add("turning");
  leaf.style.zIndex = 800;
  leaf.classList.toggle("flipped", toFlipped);
  const sc = leaf.querySelector(".poem-scroll"); if (sc) sc.scrollTop = 0;
  playFlip();
  clearTimeout(leaf._t);
  leaf._t = setTimeout(() => { leaf.classList.remove("turning"); layer(); }, 900);
}
function next() { if (current >= N) return; turn(leaves[current], true); current++; update(); }
function prev() { if (current <= 0) return; current--; turn(leaves[current], false); update(); }
function update() {
  layer();
  document.getElementById("prevBtn").disabled = current === 0;
  document.getElementById("nextBtn").disabled = current === N;
  const sp = spreads[current];
  document.getElementById("counter").textContent = current === N
    ? "The end"
    : `Prompt ${sp.i+1} / ${entries.length} · page ${sp.p+1} of ${sp.total}`;
}
update();

/* ---------- Page flip sound (generated, no audio file needed) ---------- */
let ctx = null, soundOn = true;
function playFlip() {
  if (!soundOn) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const dur = 0.55, t = ctx.currentTime;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const d = buf.getChannelData(0);
    // Crinkly paper: noise with random crackle bursts
    for (let i = 0; i < d.length; i++) {
      const crackle = Math.random() < 0.004 ? (Math.random()*2-1) * 3 : 0;
      d[i] = (Math.random()*2-1) * 0.5 + crackle;
    }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(900, t);
    bp.frequency.exponentialRampToValueAtTime(3800, t + 0.22);
    bp.frequency.exponentialRampToValueAtTime(1400, t + dur);
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.38);   // the "slap" as the page lands
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp).connect(hp).connect(g).connect(ctx.destination);
    src.start(t); src.stop(t + dur);
  } catch (e) { /* audio unavailable; flip silently */ }
}

/* ---------- Wiring ---------- */
const landing = document.getElementById("landing"), reader = document.getElementById("reader");
document.getElementById("enterBtn").addEventListener("click", () => {
  landing.hidden = true; reader.hidden = false; playFlip();
  document.getElementById("nextBtn").focus();
});
document.getElementById("backBtn").addEventListener("click", () => {
  reader.hidden = true; landing.hidden = false;
  while (current > 0) { current--; leaves[current].classList.remove("flipped"); }
  update();
});
document.getElementById("prevBtn").addEventListener("click", prev);
document.getElementById("nextBtn").addEventListener("click", next);
const soundBtn = document.getElementById("soundBtn");
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
  soundBtn.setAttribute("aria-pressed", soundOn);
});
document.addEventListener("keydown", (e) => {
  if (reader.hidden) return;
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});
