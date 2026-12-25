import type { Article } from "./types";

const DATE = "2026-12-24";

// Sample first readings from our own tests. The readers are made up.
// Keep the readings word for word: the page says that nobody has changed them.
export const SAMPLES: Article = {
  path: "/sample-devotionals",
  name: "Sample devotionals",
  title: "Sample Daily Devotionals, Written for Three Lives | Unfold",
  description: "Read three full AI-written sample devotionals for three different people: one facing a parent's illness, one with an empty house, and one with doubts.",
  heading: "Three sample devotionals, written for three different people",
  summary: "Unfold writes each devotional around what a reader is walking through. Here are three full sample readings, without the questions, free to read without an account. An AI wrote them for three made-up people: one whose father is ill, one whose last child has left home, and one who isn't sure that any of it is true.",
  published: DATE,
  updated: DATE,
  sections: [
    {
      id: "about-these-readings",
      heading: "Where these readings come from",
      blocks: [
        "These are sample readings that Claude, an AI, wrote for made-up people, from the instructions Unfold uses for a first reading. We ran them in our own test setup on December 24, 2026, one for each person, and nobody has changed the words. The instructions have had a few additions since, and the app runs extra checks that these did not go through.",
        "The Bible passages come from the Berean Standard Bible. AI can misread Scripture, so read each passage for yourself before the reflection.",
      ],
    },
    {
      id: "a-parents-illness",
      heading: "A father’s illness: “They Woke Him Up”",
      blocks: [
        "**What Priya told Unfold.** She is a nurse and a mother of two children under five. Her father was diagnosed with Parkinson’s last month. She feels distant from God, wants peace, and feels guilty when she does pray.",
        { quote: "When that evening came, He said to His disciples, “Let us cross to the other side.” After they had dismissed the crowd, they took Jesus with them, since He was already in the boat. And there were other boats with Him. Soon a violent windstorm came up, and the waves were breaking over the boat, so that it was being swamped. But Jesus was in the stern, sleeping on the cushion. So they woke Him and said, “Teacher, don’t You care that we are perishing?” Then Jesus got up and rebuked the wind and the sea. “Silence!” He commanded. “Be still!” And the wind died down, and it was perfectly calm. “Why are you so afraid?” He asked. “Do you still have no faith?” Overwhelmed with fear, they asked one another, “Who is this, that even the wind and the sea obey Him?”", reference: "Mark 4:35–41, BSB" },
        "A parent’s diagnosis arrives in the middle of everything else. The kids still need breakfast and the shift still starts on time, so the fear gets whatever minutes are left over, and prayer is competing for the same ones.",
        "The disciples had their hands full too on the night Mark tells us about. Jesus had said, “Let us cross to the other side,” so they were out on the water because He asked them to be. Then a violent windstorm came up and the waves broke over the boat until it was being swamped. Jesus was in the stern, asleep on a cushion.",
        "They woke Him with this: “Teacher, don’t You care that we are perishing?”",
        "As prayers go, it has no thanks in it and no apology for the tone. It’s closer to an accusation. They were scared, He was asleep, and it looked to them as if He didn’t care, so that is what they said. They said it to Him, though. Everything they were afraid of, including what they were afraid was true about Him, went to the one person in the boat who could do something about it.",
        "And Jesus got up. He spoke to the wind and the sea first, “Silence!” and “Be still!”, and the water went calm. Only after that did He turn to them and ask, “Why are you so afraid?” and then, “Do you still have no faith?” Those are hard questions, and He meant them. But look at when He asked them. He had already answered the prayer, with all its panic and blame, before He said a word about their faith.",
        "If guilt shows up whenever you pray, that order is worth knowing. Guilt says to get yourself right first, to explain where you’ve been and find a better tone, and then ask. These men did none of that, and He got up at the sound of their voices. He helped them while their faith was still a mess.",
        "This storm was over in a moment, and Parkinson’s is a long illness. Mark is telling us what Jesus did that night, and he gives no promise that every sickness will stop when we ask. You can still ask Him for that, as plainly as they did. What the story gives you to hold is who was in the boat. He was there when the waves were coming in and they thought He didn’t care, and the boat He was in was the one filling up.",
        "It ends with the disciples more shaken than before. “Who is this,” they ask each other, “that even the wind and the sea obey Him?” They had known Him as their teacher, and one blunt sentence in a storm showed them how much more He was. An honest prayer can start there, with less known about Him than you’d like.",
        "Their whole prayer takes about three seconds to say. So today, at the sink or in the car, you could tell Him one true sentence about your dad, in the words you’d use if nobody were grading it. If it comes out sounding like “don’t You care,” He has heard that one before, and He got up.",
      ],
    },
    {
      id: "an-empty-house",
      heading: "An empty house: “Nearly Evening in Emmaus”",
      blocks: [
        "**What Renee told Unfold.** She is 52 and drives a school bus. Her youngest moved out in August, and she doesn’t know what her evenings are for. She wants to feel close to God again, and she tends to start and stop.",
        { quote: "As they approached the village where they were headed, He seemed to be going farther. But they pleaded with Him, “Stay with us, for it is nearly evening and the day is almost over.” So He went in to stay with them. While He was reclining at the table with them, He took bread, spoke a blessing and broke it, and gave it to them. Then their eyes were opened and they recognized Jesus—and He disappeared from their sight. They asked each other, “Were not our hearts burning within us as He spoke with us on the road and opened the Scriptures to us?”", reference: "Luke 24:28–32, BSB" },
        "When a house has been full for years, the evenings mostly get decided for you. Somebody needs dinner, or a ride, or the bathroom. Then the last one moves out, and seven o’clock comes with nothing attached to it.",
        "There is an evening like that in Luke, a few days after Jesus was killed. Two of His followers, one of them named Cleopas, have walked about seven miles from Jerusalem to a village called Emmaus. They had put their hopes in Jesus, and as far as they know He is dead. The day is ending, and Luke mentions no plan for the rest of it.",
        "They do have company, though. A man caught up with them on the road and asked what they were talking about, and he has spent the walk explaining the Scriptures to them. The man is Jesus, alive again, and they have no idea. When they reach the village He looks as if He means to keep going, so they plead with Him: “Stay with us, for it is nearly evening and the day is almost over.”",
        "The reason they give is the hour. They make no promise about how closely they will listen, or whether they will ask Him again tomorrow. It is getting dark and they want Him in the house, and Luke says, “So He went in to stay with them.”",
        "If closeness with God has come and gone for you, look at how that day started. Jesus came up beside these two while they were heading away from the city where it all happened. He was near them for miles before they knew it, and He had been teaching them the whole way. Asking Him in was their part, and it took one sentence.",
        "What happens inside the house is supper. He takes the bread, blesses it, breaks it and hands it to them, and at that moment they recognize Him. Then He is gone from their sight. You might expect them to be crushed, but they start talking about the road, and how their hearts were burning while He opened the Scriptures to them. They had felt something back there and only understood it at the table. Bible reading can go that way too. A page can be doing its work in you before you could explain what it said.",
        "As for what the evening was for, they found out by having Him in it. Luke says they got up that very hour and went back to Jerusalem, all seven miles, to find the others and tell them. They had asked Him in because it was too late to be on the road, and by the end of supper they were back on it.",
        "This story won’t tell you what all your evenings are for now. It does show you how two people began one, and you can begin tonight the same way. When you sit down to eat, say their sentence to Him: “Stay with us, for it is nearly evening.” Change “us” to “me” if it’s only you at the table. Then read these five verses slowly, once, while your food is still warm. If tomorrow gets away from you, the sentence will work just as well the evening after.",
      ],
    },
    {
      id: "questions-about-jesus",
      heading: "Questions about Jesus: “The Friend Who Said Come and See”",
      blocks: [
        "**What Tomas told Unfold.** He is 26, a line cook who works nights, and he didn’t grow up in church. His roommate started following Jesus. He is curious, has a lot of doubts, and asks, “Is any of this real?”",
        { quote: "Philip found Nathanael and told him, “We have found the One Moses wrote about in the Law, the One the prophets foretold—Jesus of Nazareth, the son of Joseph.” “Can anything good come from Nazareth?” Nathanael asked. “Come and see,” said Philip. When Jesus saw Nathanael approaching, He said of him, “Here is a true Israelite, in whom there is no deceit.” “How do You know me?” Nathanael asked. Jesus replied, “Before Philip called you, I saw you under the fig tree.” “Rabbi,” Nathanael answered, “You are the Son of God! You are the King of Israel!” Jesus said to him, “Do you believe just because I told you I saw you under the fig tree? You will see greater things than these.”", reference: "John 1:45–50, BSB" },
        "It’s strange when somebody you know starts following Jesus. You could ignore a stranger with a pamphlet, but this is a person you share a kitchen with, and now you have to decide what you think.",
        "A man named Nathanael was put in that spot by his friend Philip. Philip had just met Jesus, and he came to Nathanael sure that this was the One the Scriptures had promised, Jesus of Nazareth. Nathanael said the first thing that came to him: “Can anything good come from Nazareth?”",
        "It’s a rude question, and Philip doesn’t argue with it. He says, “Come and see.” He had only just met Jesus himself. What he could do was bring his friend to the person he was talking about, and let him look for himself.",
        "So Nathanael goes, with his objection still unanswered. Jesus sees him coming and says, “Here is a true Israelite, in whom there is no deceit.” That is a generous thing to say about a man who has just insulted your hometown. Jesus could work with someone who said what he thought.",
        "Even the compliment doesn’t win Nathanael over. He asks, “How do You know me?” Jesus tells him that He saw him under the fig tree, before Philip ever called him. John doesn’t tell us what Nathanael was doing under that tree, but Nathanael knew, and it was enough to turn him completely around. He had come to look Jesus over, and he found out that Jesus had seen him first.",
        "If you’re asking whether any of this is real, this story can’t settle that by itself. You weren’t under the tree, and you have only John’s word for what was said there. What it does show is how Christianity asks to be checked. It points at a particular man and says to go and look at Him, and it lets you bring your questions along.",
        "Jesus also told Nathanael that he had only started. “You will see greater things than these,” He said. Nathanael’s name comes up once more, at the end of the same book, after Jesus has been killed and, John says, raised from the dead. Nathanael is in a boat with some of the others, and they have worked all night and caught nothing. In the early morning Jesus is standing on the shore. He has a charcoal fire going, with fish on it and some bread, and He tells them, “Come, have breakfast.”",
        "That is the claim to test, that a man who was dead cooked breakfast for a tired crew coming off a night’s work. If it didn’t happen, Christianity has nothing to offer you. If it did, then the God you’re wondering about has a face, and He knows what people need at the end of a shift.",
        "Philip’s offer is a good size for today. When you get home, read the first chapter of John, which takes about five minutes, and keep hold of the one thing in it you find hardest to believe. You could ask your roommate about it, or say it straight to Jesus, as bluntly as Nathanael did.",
      ],
    },
    {
      id: "yours",
      heading: "How yours would differ",
      blocks: [
        "Yours would start from your own answers, so it would not match any of these. You choose how long you like to read, and each day adds questions for your own response. [How Unfold makes a daily devotional](/daily-devotional-app) covers the steps, the price, and when another app suits you better.",
        "If you would rather write your own, the [SOAP method](/guides/soap-bible-study) needs a Bible, a pen, and about fifteen minutes.",
      ],
    },
  ],
  faqs: [
    { question: "Are these real devotionals from the app?", answer: "No. They are samples from our own tests, written from the instructions Unfold uses for a first reading. The readers are made up. In the app, a reading also comes with questions for you to answer." },
    { question: "Can I read a devotional without signing up?", answer: "Yes. The three on this page are free. In the app, reading your devotionals does not need an account either, and your first reading is free. A full series is part of Premium." },
    { question: "Can I share these with someone?", answer: "Yes. Send them the link to this page." },
  ],
  related: ["/daily-devotional-app", "/guides/how-to-start-a-daily-devotional", "/guides/soap-bible-study"],
};
