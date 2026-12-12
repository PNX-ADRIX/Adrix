// Blog articles. DRAFTS for the owner to approve before going live.
// Facts come only from what Adrix supplied; nothing here is invented about clients.
// Block types: p = paragraph, h = subheading, ul = bullet list, q = pull quote.

export type Block = ['p' | 'h' | 'q', string] | ['ul', string[]];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  cat: 'youtube' | 'social' | 'web' | 'seo' | 'performance';
  label: string;
  art: string;
  word: string;
  minutes: number;
  body: Block[];
};

export const CAT_LABEL: Record<Post['cat'], string> = {
  youtube: 'YouTube',
  social: 'Social',
  web: 'Web',
  seo: 'SEO',
  performance: 'Performance',
};

export const POSTS: Post[] = [
  {
    slug: 'krishi-saathi-youtube-growth',
    title: 'How Krishi Saathi grew to 43k subscribers as a faceless farming channel',
    excerpt: 'No presenter, no studio. A clear niche, a steady content plan and videos farmers actually want to watch took Krishi Saathi to 43,000 subscribers and into monetisation.',
    cat: 'youtube', label: 'YouTube', art: 'lime', word: 'krishi', minutes: 5,
    body: [
      ['p', 'Krishi Saathi is a faceless YouTube channel about agriculture and AI. There is no presenter on camera, so every video has to earn attention through its topic, script and editing alone. Adrix built the content strategy and the social media plan behind it, and the channel now has 43,000 subscribers, 379 videos and is monetised.'],
      ['h', 'Start with the farmer, not the algorithm'],
      ['p', 'The audience is practical. They want to know what to plant, how to protect a crop, which scheme applies to them and how new tools can save time or money. So every video idea started from a question a farmer would actually ask, then we worked out how to answer it clearly in the first minute.'],
      ['h', 'Why faceless works for this niche'],
      ['ul', [
        'Information matters more than personality, so clear voiceover and visuals carry the video.',
        'Production is faster, so the channel can publish consistently.',
        'AI tools help with research, visuals and voice, keeping quality high without a film crew.',
        'The format scales: the same system now runs more than one channel.',
      ]],
      ['h', 'Consistency beats viral'],
      ['p', 'Growth came from publishing on a steady schedule, not from one lucky video. A content calendar, a repeatable script structure and strong thumbnails meant every upload had a fair chance to be found in search and suggested videos.'],
      ['q', 'A faceless channel lives or dies on its first ten seconds. Say exactly what the viewer will learn, then deliver it.'],
      ['h', 'From views to income'],
      ['p', 'Reaching monetisation turned the channel into a real asset. Krishi Saathi now earns from the same content that builds its audience.'],
      ['p', 'Thinking about a faceless channel for your niche? Message us on WhatsApp and we will tell you honestly whether it can work.'],
    ],
  },
  {
    slug: 'shetkari-gyaan-monetised-channel',
    title: 'Shetkari Gyaan: turning farming knowledge into a monetised YouTube channel',
    excerpt: 'Shetkari Gyaan shares practical farming knowledge with a growing audience. With a content strategy from Adrix, it has 58.9k subscribers, 4 million views in 90 days and is monetised.',
    cat: 'youtube', label: 'YouTube', art: 'teal', word: 'shetkari', minutes: 4,
    body: [
      ['p', 'Shetkari Gyaan means "farmer’s knowledge", and that is exactly what the channel delivers. It is a faceless YouTube channel on agriculture and AI, run alongside Krishi Saathi with the same system. Adrix created the content and the strategy to grow it, and Shetkari Gyaan now has 58,900 subscribers and is monetised. In the last 90 days alone its videos were watched 4 million times by 1.7 million people.'],
      ['h', 'Same system, its own voice'],
      ['p', 'Running two channels in the same niche only works if each one has a clear identity. We gave Shetkari Gyaan its own topics, titles and visual style, so the channels help each other grow instead of competing for the same viewers.'],
      ['h', 'What we focus on every month'],
      ['ul', [
        'Topic research based on what farmers are searching for right now.',
        'Scripts that get to the answer quickly and explain it simply.',
        'Thumbnails and titles tested to improve click-through.',
        'Social media content that brings new viewers back to the channel.',
      ]],
      ['h', 'Why monetisation matters'],
      ['p', 'Subscribers are a milestone, but income is the goal. Once a channel is monetised, every new video keeps paying back the work that went into it, and the channel becomes a business asset rather than a cost.'],
      ['p', 'Together, Krishi Saathi and Shetkari Gyaan have more than 100,000 subscribers. If you have expertise people search for, we can help you turn it into a channel.'],
    ],
  },
  {
    slug: 'pnx-instagram-1k-followers-3-days',
    title: '1,000 Instagram followers in 3 days: what we did for PNX',
    excerpt: 'PNX offers several services and runs a solar business. In just three days, its Instagram page passed 1,000 followers and 700,000+ views on the dashboard.',
    cat: 'social', label: 'Social', art: 'violet', word: 'pnx', minutes: 4,
    body: [
      ['p', 'PNX is a brand that offers multiple services and also runs a solar business. They asked Adrix to grow their Instagram page. Within three days the page crossed 1,000 followers, and the dashboard showed between 700,000 and 800,000 views.'],
      ['h', 'Fix the profile before posting anything'],
      ['p', 'A new visitor decides in seconds whether to follow. Before pushing content, we made sure the bio said clearly what PNX does, the highlights answered common questions and the grid looked like one brand.'],
      ['h', 'Reels first'],
      ['p', 'Reels are still the fastest way to reach people who do not follow you yet. We planned short, clear reels with a strong opening line, so viewers knew in the first second why they should keep watching.'],
      ['ul', [
        'One idea per reel, said in the first line.',
        'Captions on screen, because most people watch with the sound off.',
        'A simple call to action: follow for more, or message to enquire.',
        'Posting at the times the audience is most active.',
      ]],
      ['h', 'Views are the start, not the finish'],
      ['q', 'Reach gets you noticed. A clear offer turns that attention into enquiries.'],
      ['p', 'With the audience growing, the next step is turning followers into leads for PNX’s services and solar business. Want a quick review of your Instagram page? Send us your handle on WhatsApp.'],
    ],
  },
  {
    slug: 'nursing-level-up-test-platform',
    title: 'Building a daily test platform that 800+ nursing students use every day',
    excerpt: 'Nursing Level Up needed a course and test website its students could use daily. Adrix designed and built it, and it now has more than 800 daily users.',
    cat: 'web', label: 'Web', art: 'ocean', word: 'nursing', minutes: 5,
    body: [
      ['p', 'Nursing Level Up prepares nursing students for their exams. They needed a website where students could take courses and sit a test every day. Adrix designed and built the platform, and it now has more than 800 daily users.'],
      ['h', 'Built for daily habits'],
      ['p', 'A test platform succeeds when students come back every day. That meant making the daily test easy to find, quick to start and simple to finish on a phone, often on a slow connection.'],
      ['h', 'What the platform does'],
      ['ul', [
        'Course content organised by subject and topic.',
        'A daily test students can take in a few minutes.',
        'Results straight after each test, so students know where to improve.',
        'A mobile-first design, because most students study on their phones.',
      ]],
      ['h', 'Speed is a feature'],
      ['p', 'When hundreds of students log in at the same time, every second of loading matters. We kept pages light and the test flow short, so the platform stays quick even at busy times.'],
      ['q', 'The best education website is the one students actually open every day.'],
      ['h', 'What this means for your business'],
      ['p', 'If you run coaching, courses or exam preparation, a platform of your own keeps students engaged between classes and gives you a product you can grow. Tell us what your students need and we will plan it with you.'],
    ],
  },
  {
    slug: 'rahul-deluxe-hotel-website-seo',
    title: 'How a hotel website and local SEO help Rahul Deluxe win more guests',
    excerpt: 'Adrix built the Rahul Deluxe hotel website and optimised it for search, helping the hotel rank among the best in the city and bring in more customers directly.',
    cat: 'seo', label: 'SEO', art: 'ember', word: 'rahul', minutes: 5,
    body: [
      ['p', 'Rahul Deluxe is a hotel. Adrix designed and built its website and handled the SEO for both the website and the business. The site is now bringing the hotel more customers and helping it rank among the best hotels in the city.'],
      ['h', 'Why a hotel needs its own website'],
      ['p', 'Booking apps are useful, but every booking through them costs a commission and the guest belongs to the app. A good website lets guests find the hotel, see the rooms and contact it directly.'],
      ['h', 'What the website includes'],
      ['ul', [
        'Clear photos and details of every room type.',
        'Location, directions and nearby places guests care about.',
        'One-tap call and WhatsApp buttons for quick enquiries.',
        'Fast loading on mobile, where most guests search.',
      ]],
      ['h', 'Local SEO: being found in your city'],
      ['p', 'When someone searches for a hotel in a city, Google shows a map and a handful of results. Getting into that list takes more than a website. We optimised the site’s pages, titles and content, and set up the business listing so Google understands where the hotel is and what it offers.'],
      ['q', 'Guests rarely scroll past the first few results. Local SEO is how a hotel gets into them.'],
      ['h', 'The result'],
      ['p', 'Rahul Deluxe now has a website that works as a sales tool, not just a brochure, and a stronger place in local search. If you run a hotel, restaurant or local business, we can do the same for you.'],
    ],
  },
  {
    slug: 'teravolt-solar-instagram-growth',
    title: 'Instagram for solar businesses: how we are growing Teravolt Solar',
    excerpt: 'Teravolt Solar works across Uttar Pradesh and Maharashtra. Adrix is growing its Instagram page to build trust and bring in enquiries from homeowners and businesses.',
    cat: 'social', label: 'Social', art: 'sand', word: 'teravolt', minutes: 4,
    body: [
      ['p', 'Teravolt Solar works across Uttar Pradesh and Maharashtra. Adrix is helping them grow their Instagram page. This is ongoing work, so this article is about our approach rather than final numbers.'],
      ['h', 'Solar is a trust purchase'],
      ['p', 'Installing solar is a big decision. Before anyone enquires, they want to know the company is real, the installs are good and the savings are genuine. Instagram is where many people check.'],
      ['h', 'The content that builds trust'],
      ['ul', [
        'Real installations, shown on rooftops in the places Teravolt serves.',
        'Simple explainers: how solar works, what it costs and how subsidies help.',
        'Answers to common questions, one per post or reel.',
        'Clear ways to enquire on WhatsApp or by phone.',
      ]],
      ['h', 'Local and consistent'],
      ['p', 'A solar company does not need followers everywhere. It needs the right people in the areas it serves to see it again and again. We plan content around those regions and post consistently, so the brand stays familiar until the customer is ready to buy.'],
      ['q', 'In solar, every install you show is proof for the next customer.'],
      ['p', 'Run a solar or home services business? Message us and we will show you what a month of content for your page would look like.'],
    ],
  },
  {
    slug: 'mahalaxmi-infra-real-estate-marketing',
    title: 'Real estate marketing that brings enquiries: our approach with Mahalaxmi Infra',
    excerpt: 'Adrix runs marketing for Mahalaxmi Infra, a real estate business, working with its sales team to turn online attention into enquiries and site visits.',
    cat: 'performance', label: 'Performance', art: 'rose', word: 'mahalaxmi', minutes: 5,
    body: [
      ['p', 'Mahalaxmi Infra is a real estate business, and Adrix handles its marketing, working closely with its sales manager. The work is ongoing, so this article shares how we approach real estate marketing rather than final numbers.'],
      ['h', 'Real estate is sold by people'],
      ['p', 'Marketing does not close a property deal; the sales team does. Our job is to bring them interested, reachable buyers, so every campaign is built around what happens after the enquiry arrives.'],
      ['h', 'How we approach it'],
      ['ul', [
        'Meta and Google ads aimed at people likely to buy in the project’s area.',
        'Lead forms and WhatsApp campaigns that make enquiring easy.',
        'Clear project details: location, sizes, amenities and price range.',
        'Fast handover of every lead to the sales team.',
        'Tracking cost per lead, and which leads become site visits.',
      ]],
      ['h', 'Quality over quantity'],
      ['p', 'Cheap leads are easy to get and hard to convert. We would rather send fewer, better enquiries, from people who know the location and budget and actually pick up the phone.'],
      ['q', 'A lead is only worth something if the sales team can turn it into a site visit.'],
      ['p', 'Selling plots, flats or commercial space? Talk to us about a campaign built around your sales team.'],
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
