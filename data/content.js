// Ganti data di file ini, simpan, lalu refresh halaman di browser.
// Taruh foto dan screenshot di folder assets/ sesuai proyek. Isi src dengan path seperti
// "assets/profile/foto-baru.webp" dan alt dengan deskripsi singkat isi gambarnya.
// Kalau foto diganti dengan nama yang sama, naikkan angka ?v=2 di src agar browser memuat versi baru.
const portfolioContent = {
  profile: {
    // Nama lengkap untuk tab Home. shortName untuk tab proyek. Sapaan dan profesi tampil di samping foto.
    name: "Mochammad Athar Humam Ghazanfar",
    shortName: "Athar Humam",
    greeting: "Hey, I’m Athar!",
    role: "Mobile Engineer · Swift & Flutter",
    photo: {
      src: "assets/profile/athar-portrait.webp",
      alt: "Athar Humam",
    },
    // Tambahkan satu string untuk setiap paragraf pada bagian About Me.
    about: [
      "I like untangling problems, one thread at a time. When a team discussion gets complicated, I’ll often pause and ask, “Have I got this right?” Then I’ll put the problem in my own words so we can decide what to tackle first.",
      "I like keeping things light when we’re stuck. A good laugh helps, and then I’m usually the one asking, “What can we try next?”",
      "The more apps I build, the more curious I get about why someone would need one in the first place.",
    ],
    // Tambah atau ubah pengalaman di sini. Link sertifikat boleh dihapus kalau tidak ada.
    experience: [
      {
        title: "Junior iOS Developer",
        organization: "Apple Developer Academy @ UC, Jakarta · Internship",
        period: "Mar 2026 – Dec 2026",
        description: "I was one of more than 100 scholarship recipients selected for the first Apple Developer Academy cohort in Jakarta. Over 10 months, I built reusable SwiftUI components with MVVM and reviewed pull requests with teammates.",
      },
      {
        title: "Mobile Application Developer",
        organization: "Nusantara Tama · Internship",
        period: "Aug 2025 – Dec 2025",
        description: "During my five-month internship, I built Auro, a mobile point-of-sale app, from scratch in Flutter. I used BLoC and Cubit for state management and integrated REST APIs. I also worked with designers and backend developers to add features, fix bugs, and address performance issues in two internal apps.",
      },
      {
        title: "Junior Mobile Programmer Trainee",
        organization: "BPSDMP KOMINFO Surabaya · VSGA",
        period: "Jun 2025",
        description: "Over three days, I completed 24.1 hours of Junior Mobile Programmer training through the Digital Talent Scholarship program. I practiced building interfaces in Flutter and Dart, managing state, and connecting an app to a database.",
        link: { label: "View certificate", url: "assets/profile/vsga-certificate.jpg" },
      },
    ],
    // Ubah periode kuliah dan catatan pendidikan di sini.
    education: [
      {
        title: "Information Technology",
        organization: "University of Jember",
        period: "Aug 2023 – Present",
        description: "I took a leave of absence to attend the Apple Developer Academy in Jakarta.",
      },
    ],
    // Link di bagian Contact. Untuk menambah email, gunakan URL "mailto:...".
    links: [
      { label: "GitHub", url: "https://github.com/Mysthios" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/atharhumam/" },
      { label: "Email", url: "mailto:mochammadatharhumamghazanfar@gmail.com" },
    ],
  },

  // Salin satu blok proyek untuk menambah proyek baru. Pakai id unik dengan
  // huruf kecil dan tanda hubung. ID ini dipakai di URL project.html?id=ticle.
  // Pertahankan id kalau URL proyek sudah pernah dibagikan.
  projects: [
    {
      id: "ticle",
      name: "Ticle",
      platform: "iOS",
      // Untuk perbandingan, isi comparison dengan median dalam ms dan kode sebelum dan sesudah.
      // skills tampil setelah ringkasan. Tebalkan nama soft skill dengan { highlight: "..." }.
      // Spasi di akhir dan awal potongan teks ikut tampil.
      // description tampil di halaman proyek. Tambahkan cardDescription jika kartu Home perlu teks tersendiri.
      cardDescription: "I built Ticle in SwiftUI to see how the same headline reads in a preview, a feed, and a full article.",
      description: "I built Ticle in SwiftUI to explore how typography shapes the reading experience.",
      skills: [
        { highlight: "Self-directed learning" },
        " · I compared the same headline across four screens to learn when to use SwiftUI text styles. Moving the photo below the title gave the full headline room to fit in three lines.",
      ],
      role: "Independent Developer",
      techStack: ["Swift", "SwiftUI"],
      links: [
        { label: "View source on GitHub", url: "https://github.com/Mysthios/Ticle" },
      ],
      // Sampul untuk kartu Home. Ganti src dan alt kalau mau ubah gambarnya.
      // Preview interaktif. Ubah judul, nama penulis, foto, dan isi artikel di sini.
      // Satu string per paragraf. Urutan artikel mengikuti urutan di bawah ini.
      demo: {
        cover: "assets/ticle/discover.webp?v=2",
        insight: "On an iPhone 17 Pro, the same headline took four lines in the feed and three in the article. Moving the photo below the title made room for larger type.",
        // readTime dalam menit. Angka 13 mengikuti data contoh di aplikasi.
        articles: [
          {
            "author": "Hiraka D. Temaram",
            "title": "Make a Graphic Card is Easy",
            "deck": "A deep dive into GPU architecture for beginners.",
            "src": "assets/ticle/graphic.webp",
            "paragraphs": [
              "Building a graphics card sounds intimidating, but at its core, it’s just a machine specialized in doing lots of calculations at once.",
              "GPUs are designed around parallel processing. Unlike CPUs, which focus on sequential tasks, GPUs split workloads into thousands of smaller jobs. This makes them ideal for rendering images, simulating physics, and training AI models.",
              "The main parts of a GPU include shader cores, memory modules, VRMs, and cooling systems. Shader cores handle calculations, memory stores textures and frame data, while VRMs stabilize power delivery.",
              "For beginners, understanding GPU architecture starts with learning how data flows: from the CPU, into VRAM, through the shader pipeline, and finally into the pixels you see on screen.",
              "It may not be easy to build one from scratch, but understanding one? That’s surprisingly approachable."
            ],
            "id": "graphic",
            "alt": "A graphics card and its components",
            "readTime": 13
          },
          {
            "author": "Soeparman",
            "title": "Kiat Kiat COD Biawak di Bojong Gede",
            "deck": "Agar tidak tertipu dengan kualitas biawak.",
            "src": "assets/ticle/biawak.webp",
            "paragraphs": [
              "Membeli biawak lewat COD memang punya tantangan tersendiri. Tidak semua penjual jujur soal kondisi hewan yang dijual.",
              "Hal pertama yang wajib diperhatikan adalah kondisi kulit. Pastikan sisik terlihat sehat, tidak ada luka, dan warna tubuh konsisten.",
              "Kedua, cek respons gerakan biawak. Biawak sehat biasanya aktif, waspada, dan punya refleks yang cepat saat disentuh.",
              "Jangan lupa lihat bagian mata dan mulut. Mata yang bening dan mulut yang bersih biasanya jadi indikator kesehatan yang baik.",
              "Terakhir, selalu ajak teman yang lebih berpengalaman kalau ini pertama kalinya. COD aman, dompet aman, biawak pun aman."
            ],
            "id": "biawak",
            "alt": "A monitor lizard",
            "readTime": 13
          },
          {
            "author": "Alexander Christopper",
            "title": "A Goose Chased Me in a Parking Lot and Somehow It Changed My Life",
            "deck": "A story about fear, enlightenment, and the fragile illusion of control.",
            "src": "assets/ticle/goose.webp",
            "paragraphs": [
              "It started like any normal Tuesday. I was walking to my car, coffee in hand, when I made eye contact with a goose.",
              "That was my mistake.",
              "Within seconds, it charged at me with an aggression I had only seen in tax audits and group project deadlines.",
              "As I ran across the parking lot, dropping both my dignity and my iced latte, I realized something important: life is unpredictable, and control is mostly an illusion.",
              "Since that day, I’ve learned to respect chaos, fear birds slightly more, and never underestimate creatures fueled by pure spite."
            ],
            "id": "goose",
            "alt": "A goose running across a lawn in front of two people",
            "readTime": 13
          },
          {
            "author": "Xiao Gyu",
            "title": "I Ate Instant Noodles Raw for a Week and Now I Can Hear Colors",
            "deck": "A culinary experiment that ended in either enlightenment or severe dehydration.",
            "src": "assets/ticle/noodles.webp",
            "paragraphs": [
              "It began as a joke. Crunchy noodles, straight from the packet, seasoning sprinkled on top like some cursed snack.",
              "Day one felt normal. By day three, I started craving boiling water but refused to use it out of principle.",
              "By day five, my body had adapted in ways science may never explain. My sleep schedule dissolved, and my dreams tasted like chicken broth.",
              "On day seven, I looked at the sunset and could swear it sounded purple.",
              "Was it enlightenment? Malnutrition? Hard to say. But one thing is certain: cook your noodles."
            ],
            "id": "noodles",
            "alt": "Instant noodles",
            "readTime": 13
          },
          {
            "author": "Soeherman",
            "title": "How to Become an NPD in Your Own Life",
            "deck": "Wake up, eat, sigh dramatically, repeat until the plot thickens.",
            "src": "assets/ticle/npd.webp",
            "paragraphs": [
              "Every main character needs a little drama, and sometimes that main character is you.",
              "Start your day by staring out the window like you’ve survived three wars, even if you just woke up.",
              "Narrate your life internally. Simple things like making coffee should feel like the climax of a character arc.",
              "Romanticize inconvenience. Missed the bus? That’s not failure, that’s plot development.",
              "Most importantly, act like the universe is subtly conspiring around your story. Because if life has no plot, you might as well write one."
            ],
            "id": "npd",
            "alt": "Illustration of a woman holding a mirror in front of her face",
            "readTime": 13
          }
        ],
      },
      covers: [
        {
          src: "assets/ticle/people.webp?v=2",
          alt: "Ticle's People screen",
        },
        {
          src: "assets/ticle/discover.webp?v=2",
          alt: "Ticle's Discover feed",
        },
        {
          src: "assets/ticle/article.webp?v=2",
          alt: "An article open in Ticle",
        },
      ],
      // Tambah satu objek per bagian. Pakai id unik untuk tautan langsung seperti #research.
      // Isi summary untuk menampilkan ringkasan dengan detail yang bisa dibuka.
      // paragraphs berisi satu string per paragraf. Semua bagian boleh punya
      // images (galeri), examples (gambar dan kode), code, takeaway, dan links.
      sections: [
        {
          id: "why-ticle",
          heading: "When does a headline need more space?",
          summary: "I could make a title stand out, but I struggled to explain when to use Title 1 or Headline. A reading app gave me a way to test that choice across screens.",
          paragraphs: [
            "I could make a title look prominent in SwiftUI, but I struggled to explain why I had picked Title 1 over Headline. I wanted to get better at making that decision before I started adjusting font sizes.",
            "I chose a reading app because text has to do so much of the work. The same story needs to catch someone’s eye in a feed, fit into a preview, and hold their attention once they start reading. I designed and built Ticle on my own in SwiftUI for iOS 26.",
          ],
        },
        {
          id: "research",
          heading: "What readers notice first",
          summary: "I studied how Medium and Matter guide readers through a story. Apple’s typography guidelines helped me compare the weight, size, and spacing of the text on each screen.",
          paragraphs: [
            "My first research question was broad. Could a clearer visual hierarchy make an app easier to read and more accessible? I kept coming back to a more basic question. Which part of the hierarchy would I actually change, and how would I know it helped?",
            "I broke that down into three things I could look for on a screen. In a feed, could I tell which text was the title and which was supporting information? In an article, could I follow a line of text into the next one? With larger text, could I still find the reading time and save the story?",
            "I looked at Medium for the way it gives long paragraphs room to breathe. Matter got me thinking about the moment before someone opens a story. If I only have five minutes, how can I tell whether I have time to read it? That question led me to put the reading estimate beside the other details on every card.",
            "I used Apple’s Human Interface Guidelines to connect those observations to SwiftUI. At the default iOS text size, Title 1 is 28 points and Title 2 is 22. Headline and Body are both 17 points, but Headline is semibold and Body is regular. That last pair helped me see how weight alone can change what stands out.",
          ],
          links: [
            { label: "Apple Human Interface Guidelines on typography", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
          ],
        },
        {
          id: "headline",
          heading: "The headline that lost its punchline",
          summary: "A two-line preview cut off the ending of my sample title. I used Headline for that compact card, let Title 2 wrap in Discover, and gave Title 1 the full width of the article.",
          paragraphs: [
            "For the screenshots, I used the same sample story in all four screens. “A Goose Chased Me in a Parking Lot and Somehow It Changed My Life” has a setup and a payoff. The words that disappear matter just as much as the number of lines.",
          ],
          // Setiap contoh punya gambar, caption, penjelasan, dan potongan kode.
          // Ganti src dengan nama file di assets/ticle/. Tulis kode Swift di antara
          // tanda backtick pada source. file adalah nama file yang tampil di atas kode.
          examples: [
            {
              heading: "Writing the first draft",
              paragraphs: [
                "I wanted the editor to guide the writer through three separate tasks. I tried prompts like “Add your title” and found the repetition awkward. I settled on “Headline” for the title, “Add deck” for the short summary, and “Start writing…” for the story itself.",
                "The headline uses bold Title 2. Both the deck and the story use Body, with a quieter color for the deck. In the editor, the long headline runs out of room after “Parking…”. I’d give the headline field room to wrap so writers can review the whole title while editing.",
              ],
              image: {
                src: "assets/ticle/editor.webp",
                alt: "Ticle editor with the goose headline and deck cut off on single lines above the opening paragraphs.",
                caption: "Editor · Bold Title 2",
              },
              code: {
                file: "WriteArticle.swift",
                source: `TextField("Headline", text: $viewModel.headline)
    .font(.title2)
    .bold()`,
              },
            },
            {
              heading: "Previewing the story",
              paragraphs: [
                "The preview puts the author, title, deck, and photo into one small card. I used a bold Headline for the title and gave it two lines. That keeps the card compact, but the reader only gets as far as “and Someh…” before the rest disappears.",
                "The preview made a useful trade-off visible. The writer can see how much fits in a compact card, while the public feed gives the title more space.",
              ],
              image: {
                src: "assets/ticle/story-preview.webp?v=2",
                alt: "Story Preview with the goose story beside a thumbnail. The title ends partway through the word Somehow.",
                caption: "Story Preview · Headline, two lines",
              },
              code: {
                file: "StoryPreview.swift",
                source: `Text(viewModel.headline.isEmpty ? "Untitled Headline" : viewModel.headline)
    .font(.headline)
    .bold()
    .foregroundColor(.primary)
    .lineLimit(2)`,
              },
            },
            {
              heading: "Choosing what to read",
              paragraphs: [
                "In Discover, the reader is comparing several stories at once. I gave the title bold Title 2 and let it grow vertically. The goose story takes four lines here, so the whole punchline survives. The deck gets one line, and the author, date, and reading time sit in smaller caption text.",
                "That extra height has a cost. A long headline pushes the next story further down the feed. I chose to spend the space on the title because it carries the main reason to open the article.",
              ],
              image: {
                src: "assets/ticle/discover.webp?v=2",
                alt: "Three cards in Discover. The third shows the full goose headline in four lines and a shortened deck.",
                caption: "Discover · Title 2, four lines in this example",
              },
              code: {
                file: "Discover.swift",
                source: `Text(article.title)
    .font(.title2)
    .bold()
    .foregroundColor(.primary)
    .fixedSize(horizontal: false, vertical: true)

Text(article.subheadline)
    .font(.subheadline)
    .foregroundColor(.secondary)
    .lineLimit(1)`,
              },
            },
            {
              heading: "Opening the article",
              paragraphs: [
                "Once the reader opens a story, the title has the whole width of the page. I used SwiftUI’s .title, which corresponds to Title 1. Even at the larger size, the same headline fits in three lines because the photo now sits below it. The full deck is visible too.",
                "The prototype still uses a fixed photo caption. That’s why the picture of a goose says “How GPUs are made”. I’d make the caption part of the article data so it can describe the actual image.",
              ],
              image: {
                src: "assets/ticle/article.webp?v=2",
                alt: "The full goose headline spans three lines above the deck, reading time, photograph, and opening paragraphs.",
                caption: "Article Detail · Title 1, three lines",
              },
              code: {
                file: "ArticleDetail.swift",
                source: `Text(viewModel.article.title)
    .font(.title)
    .bold()
    .foregroundColor(.primary)

Text(viewModel.article.subheadline)
    .font(.subheadline)
    .foregroundColor(.secondary)`,
              },
            },
          ],
        },
        {
          id: "reading",
          heading: "From the title to the first paragraph",
          summary: "Moving the photo below the title let the whole headline fit in three lines. I used Body for both articles and comments, with six extra points between lines in the article.",
          paragraphs: [
            "When I looked up line height in Apple’s guidelines, I found it under “leading”. The default Body style has 22 points of leading at the standard size. I wanted to see what would happen if I kept that system style and gave the article more space between lines.",
          ],
          examples: [
            {
              heading: "Space for a long read",
              paragraphs: [
                "I added six points of space between lines in the article body. That lets the system handle the text size while giving each line of a long paragraph more room. The extra space belongs to the article text, so it leaves the title and the controls alone.",
              ],
              image: {
                src: "assets/ticle/article.webp?v=2",
                alt: "The article body in Ticle with extra space between lines.",
                caption: "Article body · 6 points of extra line spacing",
              },
              code: {
                file: "ArticleDetail.swift",
                source: `Text(viewModel.article.content)
    .font(.body)
    .lineSpacing(6)
    .padding(.horizontal, 16)`,
              },
            },
            {
              heading: "A shorter conversation",
              paragraphs: [
                "For responses, I kept Body at its normal line height. The shorter messages sit close to the author’s name and reply controls. I could keep the same text style in both places and adjust spacing for the way each one is read.",
              ],
              image: {
                src: "assets/ticle/comments.webp",
                alt: "Responses sheet with a two-line comment, author name above, and reply controls below.",
                caption: "Responses · Body with normal line height",
              },
              code: {
                file: "CommentSheet.swift",
                source: `Text(comment.text)
    .font(.body)
    .fontWeight(.regular)
    .lineHeight(.normal)
    .fixedSize(horizontal: false, vertical: true)`,
              },
            },
          ],
          links: [
            { label: "SwiftUI line spacing", url: "https://developer.apple.com/documentation/swiftui/view/linespacing(_:)" },
            { label: "SwiftUI line height", url: "https://developer.apple.com/documentation/swiftui/view/lineheight(_:)" },
          ],
        },
        {
          id: "reading-time",
          heading: "Making room for reading time",
          summary: "Back in the feed, each title shares a card with a reading estimate and a bookmark. I wanted to see what happened to those details when the text grew.",
          paragraphs: [
            "I started with a simple question. How does an app know that a story takes five minutes to read? For a new article, I count the space-separated words, divide by 200 using whole minutes, and show at least one minute. A 1,000-word draft gives an estimate of five minutes.",
            "The 13 minutes on the sample cards is a placeholder. Every sample has the same value, so these screenshots show where the estimate appears. To see whether the number helps people choose a story, I’d give them a feed with different reading times and a few minutes to spare.",
          ],
          images: [
            {
              src: "assets/ticle/discover.webp?v=2",
              alt: "Discover cards with a reading estimate next to the bookmark.",
              caption: "The sample feed shows 13 minutes on each card.",
            },
          ],
          code: {
            file: "WriteArticleViewModel.swift",
            source: `readTime: max(1, content.split(separator: " ").count / 200),`,
          },
        },
        {
          id: "dynamic-type",
          heading: "Testing the feed with larger text",
          summary: "At Accessibility 1, the second title grew to three lines. The time wrapped and the bookmark stayed visible, but the one-line summary lost more words.",
          paragraphs: [
            "After the initial research, I checked the same Discover feed on an iPhone 17 Pro simulator running iOS 26.5. I kept the feed at the top and changed the text size from Large, the default, to Accessibility 1. That’s the largest size the current tab view allows.",
          ],
          // Pakai images untuk perbandingan. Setiap gambar punya alt dan caption sendiri.
          images: [
            {
              src: "assets/ticle/discover.webp?v=2",
              alt: "Default Discover feed with the second title on two lines and the reading time on one line.",
              caption: "Large (default) · The second title takes two lines. The reading time fits on one.",
            },
            {
              src: "assets/ticle/discover-ax1.webp",
              alt: "Discover at Accessibility 1. The second title takes three lines, the deck ends in an ellipsis, and the reading time wraps beside the bookmark.",
              caption: "Accessibility 1 · The second title takes three lines. The reading time wraps beside the bookmark.",
            },
          ],
          code: {
            file: "TabView.swift",
            source: `.dynamicTypeSize(.xSmall ... .accessibility1)`,
          },
          takeaway: "The second card kept its full title, reading time, and bookmark. The one-line deck lost more words, and the third story slipped behind the tab bar. I’d try letting the deck wrap and test the larger accessibility sizes next.",
        },
        {
          id: "people",
          heading: "The same trade-off with names",
          summary: "I checked another tight space in the author picker. The label shortened Alexander Christopper to “Alexande…”, so the full name below it became essential.",
          paragraphs: [
            "The same question came up outside the reading flow. How much space does a name need when it’s a filter, a heading, or the focus of a profile?",
          ],
          examples: [
            {
              heading: "Choosing an author",
              paragraphs: [
                "The People picker uses a single caption line under each avatar. The selected name gets a heavier weight and a ring around the avatar. “Alexander Christopper” becomes “Alexande…” in the picker. The full name appears just below in Headline, above the same article card I used in Discover.",
              ],
              image: {
                src: "assets/ticle/people.webp?v=2",
                alt: "People picker with a shortened author label above the full name Alexander Christopper and his story.",
                caption: "People · Caption in the picker, Headline below",
              },
              code: {
                file: "People.swift",
                source: `Text(person.name)
    .font(.caption)
    .fontWeight(isSelected ? .semibold : .regular)
    .foregroundColor(isSelected ? .primary : .secondary)
    .lineLimit(1)`,
              },
            },
            {
              heading: "Introducing a profile",
              paragraphs: [
                "My full name takes two lines next to the avatar. I gave it bold Title 2 and used Caption for the follower counts. The smaller “Profile” label in the toolbar uses Headline, leaving the strongest emphasis on the person.",
              ],
              image: {
                src: "assets/ticle/profile.webp?v=2",
                alt: "Profile with Mochammad Athar Humam Ghazanfar on two lines and follower counts in smaller text.",
                caption: "Profile · Title 2 for the name",
              },
              code: {
                file: "Profile.swift",
                source: `Text(viewModel.profile.person.name)
    .font(.title2)
    .fontWeight(.bold)
    .foregroundColor(.primary)
    .lineLimit(2)
    .fixedSize(horizontal: false, vertical: true)`,
              },
            },
          ],
        },
        {
          id: "scroll-performance",
          heading: "How smoothly does the feed scroll?",
          summary: "In two simulator sessions, the median interval between display callbacks was 16.7 ms. Five of 1,234 intervals exceeded 33.3 ms, all near the point where scrolling reversed.",
          paragraphs: [
            "I tested the Release build on an iPhone 17 Pro simulator running iOS 26.5. An automated test scrolled up and down through the five sample articles. A CADisplayLink probe recorded the time between callbacks when the scroll position changed.",
            "The longest interval was 46.3 ms. These measurements describe callback timing on the simulator. To find out whether readers see a pause, I’d repeat the same gestures on an iPhone and inspect the affected frames with Instruments.",
            "I also timed the move from a tap to the article body. XCTest took a median of 1.76 seconds to tap the card and find the text. In a separate run, I measured from the end of the tap to SwiftUI’s onAppear callback. The first run took 121.8 ms and the next five had a median of 18.3 ms. That callback can happen before the transition finishes.",
          ],
        },
        {
          id: "lessons",
          heading: "How I choose a text style now",
          summary: "I start with what the reader needs to find first. Then I test the layout with long text and larger Dynamic Type sizes to see what gets lost.",
          paragraphs: [
            "In the feed, I want the reader to see the whole title and enough information to choose a story. In the article, I want them to find the beginning of the text and follow it comfortably.",
            "The simulator showed me where the layout held up and where it ran out of room. My next question is whether a reader can still choose a story quickly when they need larger text. I’d ask someone to find a short read, save it, and tell me what they missed along the way.",
          ],
        },
      ],
    },
    {
      id: "deskscape",
      name: "Deskscape",
      platform: "iPadOS",
      cardDescription: "I prepared full-size 3D models and worked with my teammates to test how they behaved on a real desk in AR.",
      description: "We built an AR planner to see how a full-size monitor, keyboard, and mouse would fit on a real desk before moving any equipment.",
      skills: [
        { highlight: "Collaboration" },
        " · I worked with the AR team to check whether the 3D models I integrated fit on a real desk at full scale and responded to taps.",
      ],
      role: "Programmer · 3D Asset Integration",
      techStack: ["Swift", "SwiftUI", "ARKit", "RealityKit", "Reality Composer Pro"],
      // Ganti src dengan video MP4 baru. poster adalah gambar sebelum video diputar.
      tutorial: {
        src: "assets/deskscape/guide.mp4?v=4",
        poster: "assets/deskscape/setup.webp",
      },
      // Gambar pertama tampil di kartu Home dan pembuka proyek.
      covers: [
        {
          src: "assets/deskscape/setup.webp",
          alt: "Deskscape on iPad showing a virtual iMac, keyboard, and mouse on a green grid over a real desk.",
        },
      ],
      // Untuk menambah cerita, salin satu blok dan ganti id, heading, dan summary.
      // paragraphs berisi satu string per paragraf. images dan code boleh dikosongkan.
      sections: [
        {
          id: "purpose",
          heading: "Why we chose a desk for our AR experiment",
          summary: "We had a short time to explore Apple’s frameworks. A desk gave us a question we could test with AR. Would a monitor, keyboard, and mouse fit together?",
          paragraphs: [
            "We started by exploring what we could build with Apple’s technologies. AR and VR caught the whole team’s attention. We had limited time, so we looked for an idea where we could put the technology to work quickly and see the result in front of us.",
            "A desk gave us a useful constraint. A monitor can look small in a product photo and still take up most of the space you have. With AR, we could put a model on the actual surface and see what room was left for a keyboard and mouse.",
          ],
        },
        {
          id: "development",
          heading: "Getting a model onto the desk",
          summary: "I brought the 3D assets into Reality Composer Pro. I paired with the teammates building the AR interactions so we could check how each model behaved once it loaded.",
          paragraphs: [
            "Once we settled on the idea, we split the work. I took responsibility for getting the 3D assets into the app using the version of Reality Composer Pro we had at the time. My teammates worked on the AR interactions. Pairing with them helped me understand what each model needed to do once it appeared on the desk.",
            "The catalog identifies each item by its asset name. The 24-inch iMac, for example, points to 24inch_iMac. The keyboard and mouse follow the same path. The app loads that model from the Workspacy package and wraps it in an entity the AR view can select and move.",
          ],
          code: {
            file: "ModelLoader.swift",
            source: `let entity = try await Entity(named: name, in: .module)`,
          },
          images: [
            {
              src: "assets/deskscape/catalog.webp",
              alt: "Directory Studio showing monitors and laptops next to an iMac and Magic Keyboard on a marked desk.",
              caption: "Selecting the Magic Keyboard in Directory Studio",
            },
          ],
        },
        {
          id: "scale",
          heading: "What a 1:1 scale preserves",
          summary: "A virtual keyboard that’s too small leaves space for a mouse that might never fit. We used the Magic Keyboard’s 27.9 cm width as a reference and kept the asset at its original scale.",
          paragraphs: [
            "For a desk planner, the size of a model affects every decision that follows. The catalog lists the Magic Keyboard as 27.9 cm wide. If the model were too small, the space beside it would look available even when the real keyboard would fill it.",
            "The app uses a scale factor of one on all three axes. That preserves the dimensions we prepared in the asset. It also generates collision shapes so a tap on a model can select it. I learned to think about how a model would behave when someone tried to use it on a surface.",
          ],
          images: [
            {
              src: "assets/deskscape/setup.webp",
              alt: "A virtual keyboard and mouse placed together on the desk.",
              caption: "The keyboard and mouse share the same desk at 1:1 scale.",
            },
          ],
          code: {
            file: "ItemCategory.swift",
            source: `public var scaleCorrection: SIMD3<Float> {
    return SIMD3<Float> (1,1,1)
}`,
          },
        },
        {
          "id": "model-performance",
          "heading": "Placing the same model twice",
          "summary": "In a local Mac benchmark, caching cut the median time for a second request for the same model from 203.95 ms to 0.10 ms across 11 assets.",
          "paragraphs": [
            "I integrated the full-size 3D assets for the iPad app. Placing a second monitor used to load the asset again and regenerate the shapes that respond to taps. In a later performance review, an AI coding assistant added a cache and ran the benchmark. NSCache now holds one template. A matching request clones the model and its children.",
            "The app can move an object or tint it red when placement fails. Those changes should stay with that object. The system can evict the template under memory pressure."
          ],
          "comparison": {
            "metric": "Second request for the same model",
            "before": 203.95,
            "after": 0.1,
            "file": "PlaceableEntityFactory.swift",
            "previous": "let loadedEntity = try await ModelLoader.load(named: type.assetName)\n\nlet containerEntity = ModelEntity()\ncontainerEntity.name = \"placed_\\(type.rawValue)\"\ncontainerEntity.addChild(loadedEntity)\n\n// Apply the model’s scale.\ncontainerEntity.generateCollisionShapes(recursive: true)\nreturn containerEntity",
            "current": "private static let templates = NSCache<NSString, ModelEntity>()\nprivate static let recentKey: NSString = \"recent\"\n\nlet name = \"placed_\\(type.rawValue)\"\nif let template = templates.object(forKey: recentKey),\n   template.name == name {\n    return template.clone(recursive: true)\n}\n\n// After loading and preparing the model\ntemplates.setObject(\n    containerEntity.clone(recursive: true),\n    forKey: recentKey\n)\nreturn containerEntity"
          },
          "code": {
            "file": "Bench.swift",
            "source": "// Run immediately after the first request for this type.\nlet secondStart = ProcessInfo.processInfo.systemUptime\nlet second = await PlaceableEntityFactory.makeEntity(for: type)\nlet repeatMs = (ProcessInfo.processInfo.systemUptime - secondStart) * 1000\nprecondition(second !== model && second.name == model.name)\nprecondition(second.visualBounds(relativeTo: nil) == model.visualBounds(relativeTo: nil))"
          },
          "takeaway": "The Release build on Mac handled 55 repeat requests per version, five per asset after warm-up. The benchmark checked model bounds, collision components and independent positions. The first request still loads the asset. Camera tracking and rendering on iPad need a separate test."
        },
        {
          id: "scan",
          heading: "Where the desk ends",
          summary: "The keyboard’s size only tells us half the story. Our team used ARKit to find the surface and the corners marked by the user to define the usable area.",
          paragraphs: [
            "The app casts a ray from the center of the camera view to find a point on the desk. The first point sets the height for the rest. Once the user marks at least three points, the app builds a flat mesh from them.",
            "That green grid gives the placement logic a boundary. We could now check whether a full-size model fit inside it.",
          ],
          images: [
            {
              src: "assets/deskscape/grid.webp",
              alt: "A green rectangular grid over the scanned desk, ready for a product to be placed.",
              caption: "The calibrated desk before any equipment is placed",
            },
          ],
          code: {
            file: "ARViewCoordinator+Calibration.swift",
            source: `let targetY = stateManager.calibrationPoints.first?.y ?? focusPos.y
let flatPos = SIMD3<Float>(focusPos.x, targetY, focusPos.z)`,
          },
        },
        {
          id: "placement",
          heading: "Testing the space between objects",
          summary: "Within the grid, the user can move and rotate the keyboard beside a mouse. Adding a display lets them check viewing distance and eye level before saving the layout.",
          paragraphs: [
            "The placement logic looks for a nearby valid position if the selected spot is occupied. The user can then move, rotate, or remove the object. That made the model’s collision shape important for both placement and selection.",
            "The team also used the camera to estimate the user’s eye position relative to the nearest display. In the walkthrough, the distance reaches 62 cm and the estimated eye level sits 8 cm above the screen. Both readings turn green.",
            "These estimates depend on how the user holds the iPad. The walkthrough shows how the readings change as the user moves.",
          ],
          images: [
            {
              src: "assets/deskscape/ar.webp",
              alt: "A virtual laptop with move, rotate, and delete controls above it and the workspace measurements in the lower right.",
              caption: "A laptop layout with the adjustment controls visible",
            },
            {
              src: "assets/deskscape/setup.webp",
              alt: "A virtual iMac, keyboard, and mouse in the same workspace, with controls next to the mouse.",
              caption: "Testing the space left around a desktop setup",
            },
          ],
          code: {
            file: "ARViewCoordinator+PlacementObject.swift",
            source: `let gestures = arView.installGestures([.translation, .rotation], for: entity)`,
          },
        },
        {
          id: "outcome",
          heading: "What pairing changed for me",
          summary: "Working with the AR team taught me to check an asset in use. I now look at its scale, the room it leaves for other objects, and how it responds to a tap.",
          paragraphs: [
            "The most useful part of working alongside the AR team was seeing what happened after a model loaded. A keyboard needs enough room beside a mouse. A monitor needs a base that sits on the desk and a screen that can be compared with the viewer’s eye level.",
            "That gave me a practical way to review my work with the team. I could follow one item from the catalog to the desk, then ask whether its size, placement, and controls made sense together.",
          ],
        },
      ],
    },
    {
      id: "lawtionary",
      name: "Lawtionary",
      platform: "macOS",
      cardDescription: "I built parts of a macOS legal editor and fixed a scroll jump that made readers lose their place while editing a clause.",
      description: "We built Lawtionary to speed up legal research. I worked on the macOS interface for its legal dictionary and contract editor.",
      skills: [
        { highlight: "Problem-solving" },
        " · I traced a scroll jump to a duplicate update between SwiftUI and AppKit. Skipping that update kept readers on the clause they were editing.",
      ],
      role: "Front-end Developer · macOS",
      // Dokumen contoh dan glosarium ada di previews/lawtionary/data.js.
      demo: { type: "lawtionary" },
      techStack: ["Swift", "SwiftUI", "AppKit"],
      covers: [
        {
          src: "assets/lawtionary/document.webp",
          alt: "Lawtionary showing a contract with highlighted passages and review suggestions beside the text.",
        },
      ],
      // Isi studi kasus. Setiap summary bisa dibuka untuk membaca cerita lengkapnya.
      sections: [
        {
          id: "purpose",
          heading: "Why legal research takes time",
          summary: "For “A Gift for Indonesia,” our team explored how small companies review contracts. A single term could send a reviewer through several regulations before they could decide how to word a clause.",
          paragraphs: [
            "Our brief was “A Gift for Indonesia.” We looked at several sectors and asked where we could make a practical difference. Law caught our attention precisely because none of us had worked in it. We started by learning how people drafted, stored, and reviewed contracts.",
            "We found teams that still stored their files on hard drives and reviewed drafts by hand. Research took time because the law covers so many areas, and the same wording can mean different things in different contexts.",
          ],
        },
        {
          id: "research",
          heading: "From a definition to a draft",
          summary: "We built a legal dictionary to show definitions alongside their sources. For drafting and review, we built an editor that shows suggestions from a local AI model beside the original text.",
          paragraphs: [
            "Some teams stored files on hard drives and reviewed drafts by hand. Smaller companies could struggle to hire an intern to help with the first pass. We wanted to shorten the time spent looking up terms and checking wording.",
            "The dictionary lets a reviewer trace a definition to a specific article. The editor works much like Grammarly. It flags passages and explains suggested changes so the reviewer can decide what to keep.",
          ],
        },
        {
          id: "development",
          heading: "My role in the macOS interface",
          summary: "I built an early SwiftUI layout that let readers switch between the dictionary and the editor. I also worked on the toolbar and the AppKit text view. My teammates handled AI and legal search.",
          paragraphs: [
            "Our early version put Dictionary and Suggestion in a sidebar. Selecting a tool changed the detail view. That gave us a starting point for linking legal research with drafting.",
            "The team refined the interface as we went. In the current editor, the document list sits on the left, the contract stays in the middle, and the review panel sits on the right. A reviewer can select a highlighted phrase, read the reason for the suggestion, then accept it or leave the wording as it is.",
            "For example, the editor highlights “ditanda tangani” and suggests “ditandatangani”. Selecting Terima applies the correction in the document.",
          ],
          images: [
            {
              src: "assets/lawtionary/document.webp",
              alt: "A contract in Lawtionary with highlighted text, document navigation, and a panel of suggested edits.",
              caption: "A review session in the macOS app",
            },
          ],
          examples: [
            {
              heading: "Switching between tools",
              paragraphs: ["I used NavigationSplitView to connect the sidebar selection to the detail pane. Dictionary opened the lookup screen. Suggestion showed the toolbar and a TextEditor bound to the document. In the current app, the dictionary opens from the dashboard."],
              image: {
                src: "assets/lawtionary/sidebar.png",
                alt: "The original macOS editor with Dictionary and Suggestion in the sidebar.",
                caption: "The early editor with a sample contract",
              },
              code: {
                file: "DocumentEditorView.swift",
                commit: "https://github.com/MorpKnight/AMT/commit/93dffba4f3b9df3fc1eb24aebec738f787add2d3",
                source: `NavigationSplitView {
        EditorSidebar(selection: $selectedSidebarItem)
    } detail: {
        VStack(spacing: 0) {
            if selectedSidebarItem == .suggestion || selectedSidebarItem == nil {
                EditorToolbar(documentTitle: $documentTitle)
                Divider()
            }

            switch selectedSidebarItem {
            case .dictionary:
                DictionaryView()
            case .suggestion, .none:
                TextEditor(text: $document.text)
                    .font(.body)
                    .scrollContentBackground(.visible)
            }
        }
    }
}`,
              },
            },
            {
              heading: "Undo and redo in the toolbar",
              paragraphs: ["In the September build, I connected the toolbar and keyboard shortcuts to the same pending actions. The AppKit editor reported whether undo or redo was available, so SwiftUI could disable each button when there was nothing to restore. The team later revised these controls."],
              image: {
                src: "assets/lawtionary/toolbar.png",
                alt: "The original toolbar with Undo enabled and Redo disabled.",
                caption: "The September toolbar with Undo available",
              },
              code: {
                file: "EditorToolbar.swift",
                commit: "https://github.com/MorpKnight/AMT/commit/2379c8258911d684db8173cd4d100e7901d1fbe6",
                source: `private var historyGroup: some View {
    HStack(spacing: 2) {
        toolbarIconButton(
            systemName: "arrow.uturn.backward",
            help: "Undo (⌘Z)",
            isEnabled: viewModel.canUndo
        ) {
            viewModel.pendingAction = .undo
        }
        .keyboardShortcut("z", modifiers: .command)
        toolbarIconButton(
            systemName: "arrow.uturn.forward",
            help: "Redo (⇧⌘Z)",
            isEnabled: viewModel.canRedo
        ) {
            viewModel.pendingAction = .redo
        }
        .keyboardShortcut("z", modifiers: [.command, .shift])
    }
    .toolbarGroupStyle()
}`,
              },
            },
          ],
        },
        {
          id: "formatting",
          heading: "Keeping a clause in context",
          summary: "A clause can depend on the heading or list above it. I changed how the editor imported Word files to preserve that structure.",
          paragraphs: [
            "The first thing a reviewer sees is the imported document. I initially worked on converting Word files to Markdown. When I revisited the import flow, I gave Word and RTF files a separate path. AppKit reads the text with its formatting, and the editor keeps those attributes alongside the document structure.",
            "That gave me a concrete way to check the result. In a test, I used a centered heading with a custom font, line spacing, and indentation, then checked that those details survived a round trip through the document model.",
          ],
          images: [
            {
              src: "assets/lawtionary/document.webp",
              alt: "A contract in the editor with numbered clauses and section headings.",
              caption: "Headings and numbered clauses in the editor",
            },
          ],
          code: {
            file: "DocumentStorageManager.swift",
            source: `case "docx", "doc", "rtf", "html", "htm":
    let native = try DocxToMarkdownConverter.loadAttributedString(fileURL: url)
    payload = DocumentRenderNormalizer.fromNative(native)
case "md", "markdown":
    let markdown = try String(contentsOf: url, encoding: .utf8)
    payload = DocumentRenderNormalizer.fromMarkdown(markdown)
case "txt", "":
    let plainText = try String(contentsOf: url, encoding: .utf8)
    payload = DocumentRenderNormalizer.fromPlainText(plainText)`,
          },
        },
        {
          id: "reading-position",
          heading: "Why typing moved the reader to the end",
          summary: "When SwiftUI sent an edit back to AppKit, the editor could replace the same text twice and reset the scroll position. I added a check to keep the reader on the clause they were editing.",
          paragraphs: [
            "Once the document opened with its formatting intact, I ran into a problem halfway through a contract. Typing updated the text in AppKit, which then sent the change back to SwiftUI. SwiftUI could ask the editor to render that same text again. Replacing the text storage at that point reset the scroll position.",
            "I added a check before replacing the content. If the text and its formatting already match, the editor keeps the existing text view and updates the controls. The reader can continue from the same clause.",
          ],
          images: [
            {
              src: "assets/lawtionary/document.webp",
              alt: "The contract editor showing the document, page controls, and review sidebar.",
              caption: "The editor keeps the clause in view during review.",
            },
          ],
          code: {
            file: "HighlightedDocumentTextEditor.swift",
            commit: "https://github.com/MorpKnight/AMT/commit/2379c8258911d684db8173cd4d100e7901d1fbe6",
            source: `if rendered.isEqual(to: textView.attributedString()) {
    publishHistoryState()
    pushFormattingState()
    return
}`,
          },
        },
        {
          id: "glossary",
          heading: "Tracing a term to its source",
          summary: "Once readers could edit a clause in place, they still needed to check what its terms meant. I built the search field and early definition cards so readers could check the legal source and follow related terms.",
          paragraphs: [
            "The dictionary gave readers a way to check a term against its legal source. The entry for “Cadangan Strategis Energi” shows its definition alongside Article 1 of Law No. 30 of 2007 and links to related terms.",
          ],
          images: [
            {
              src: "assets/lawtionary/reference.webp",
              alt: "The Lawtionary glossary entry for Cadangan Strategis Energi, with a definition, legal reference, and related terms.",
              caption: "A glossary entry with its legal source",
            },
          ],
          examples: [
            {
              heading: "One lookup, two ways to start",
              paragraphs: ["I bound the field to searchText. Pressing Return or clicking the magnifying glass called the same lookup method. The view model then determined whether to show the search screen or the entry."],
              image: {
                src: "assets/lawtionary/lookup.png",
                alt: "The original lookup field and popular legal terms.",
                caption: "The August glossary search screen",
              },
              code: {
                file: "DictionaryView.swift",
                commit: "https://github.com/MorpKnight/AMT/commit/338274635d98f67b3bb9deb5bee280b37d6dbb2e",
                source: `TextField("Telusuri glosarium hukum...", text: $viewModel.searchText)
                    .textFieldStyle(.plain)
                    .font(.system(size: 14))
                    .onSubmit {
                        viewModel.lookupCurrentText()
                    }

                Button(action: {
                    viewModel.lookupCurrentText()
                }) {
                    Image(systemName: "magnifyingglass")
                        .font(.system(size: 14))
                        .foregroundStyle(.secondary)
                }
                .buttonStyle(.plain)`,
              },
            },
            {
              heading: "Following a related term",
              paragraphs: ["I placed the legal reference under the definition. When an entry had related terms, I displayed them under Lihat Juga. Each chip triggered a lookup for that term, so readers could continue without typing a new query."],
              image: {
                src: "assets/lawtionary/entry.png",
                alt: "The Jaksa entry with definitions, legal references, and related terms.",
                caption: "The early Jaksa entry with related terms under Lihat Juga",
              },
              code: {
                file: "DictionaryDetailView.swift",
                commit: "https://github.com/MorpKnight/AMT/commit/338274635d98f67b3bb9deb5bee280b37d6dbb2e",
                source: `if !entry.seeAlso.isEmpty {
    VStack(alignment: .leading, spacing: 12) {
        Text("Lihat Juga")
            .font(.system(size: 14, weight: .bold))
            .foregroundStyle(sectionHeaderColor)

        // Chips Flow / Row
        HStack(spacing: 10) {
            ForEach(entry.seeAlso, id: \.self) { term in
                SeeAlsoChip(term: term) {
                    viewModel.lookupTerm(term)
                }
            }
        }
    }
    .padding(.top, 8)
}`,
              },
            },
          ],
        },
        {
          "id": "editor-performance",
          "heading": "How does the editor handle a long contract?",
          "summary": "In a standalone macOS editor test, opening a 300-clause sample took a median of 36.5 ms. Inserting a character and laying out the text again took 5.2 ms.",
          "paragraphs": [
            "I used synthetic contracts with 20 and 300 clauses. I timed normalization and layout, then inserted one character halfway through each document. I compared the text, font and scroll position before and after the edit.",
            "The shorter document took 18.5 ms to open and 0.6 ms to edit. These are medians from five runs per size after warming up. The test ran the AppKit editor separately, with no file download or AI processing."
          ],
          "takeaway": "The edit preserved the displayed font and scroll position. I also spotted a separate issue during import. A 32-point heading in the sample appeared at 18 points before typing. I’d trace that conversion next."
        },
        {
          id: "outcome",
          heading: "What I learned from my first macOS app",
          summary: "Learning how contracts are structured helped me see why the interface had to preserve two kinds of context. Readers need to know where a clause sits in a document and where a definition comes from.",
          paragraphs: [
            "I learned how to bring an AppKit text view into a SwiftUI interface. Fixing the scroll jump taught me to follow an edit all the way from the moment someone typed a character to the moment SwiftUI refreshed the view.",
            "As a team, we started with the basics of law. We learned how contracts are organized into articles and clauses, how a definition can shape the meaning of a clause, and how to trace a legal term back to the regulation that defines it.",
            "That changed how I thought about the interface. When someone reviews a phrase, they need to see it in context. When they look up a term, they need to know where the definition comes from. Learning how to read a contract helped me understand why both mattered.",
          ],
        },
      ],
    },
    {
      id: "j-tour",
      name: "J-Tour",
      platform: "Mobile",
      cardDescription: "I coordinated our three-person team and built the Flutter home screen for checking local weather and exploring Jember.",
      description: "A travel app for exploring Jember, from finding a beach or waterfall to planning the drive there.",
      skills: [
        { highlight: "Team coordination" },
        " · I divided features across our three-person team and checked in daily. On Home, I used Riverpod to track loading and let visitors retry failed requests.",
      ],
      // Ganti role dan cerita di bawah sesuai pembagian tugas tim.
      role: "Project Manager · Flutter Developer",
      techStack: ["Flutter", "Dart", "Riverpod", "Express", "Firebase", "Cloudinary"],
      // Ikon di halaman detail. Foto kartu utama tetap di covers.
      detailIcon: { src: "assets/j-tour/icon.png", alt: "J-Tour app icon" },
      // Screenshot asli Flutter dari simulator iPhone 17 Pro. Ganti src, alt, dan caption di sini.
      screenshots: [
        {
          src: "assets/j-tour/screen-explore.png",
          alt: "J-Tour’s Explore screen shows a search field, category filters, and destinations in Jember.",
          caption: "Explore Jember",
        },
        {
          src: "assets/j-tour/screen-papuma.png",
          alt: "The Papuma Beach page shows a photo, a bookmark, visitor information, and directions.",
          caption: "Papuma Beach",
        },
        {
          src: "assets/j-tour/screen-saved.png",
          alt: "The saved list contains Papuma Beach and Tancak Waterfall.",
          caption: "Saved places",
        },
      ],
      covers: [
        {
          src: "assets/j-tour/cover.png",
          alt: "Sunset over the rocks at Papuma Beach, with the J-Tour bookmark control.",
        },
      ],
      // Data contoh untuk Try preview. Ganti foto, kategori, dan deskripsi di sini.
      demo: {
        type: "j-tour",
        places: [
          {
            name: "Pantai Papuma",
            category: "Pantai",
            photo: "assets/j-tour/papuma.jpg",
            description: "Papuma adalah singkatan dari Pasir Putih Malikan. Di pantai ini, gugusan batu karang menjulang di antara ombak dan pasir putih.",
          },
          {
            name: "Air Terjun Tancak",
            category: "Air Terjun",
            photo: "assets/j-tour/tancak.jpg",
            description: "Air terjun ini mengalir dari tebing yang dikelilingi pepohonan. Dari bawah, kamu bisa melihat air jatuh di antara bebatuan.",
          },
          {
            name: "Teluk Love",
            category: "Pantai",
            photo: "assets/j-tour/teluk-love.jpg",
            description: "Dari atas bukit, garis pantai Teluk Love membentuk lengkungan seperti hati. Pemandangannya menghadap ke laut selatan Jember.",
          },
        ],
      },
      // Tambahkan bagian baru ke sections untuk memperpanjang studi kasus.
      sections: [
        {
          id: "purpose",
          heading: "Five requirements, one trip",
          summary: "Our three-person team drew a tourism theme for two courses at the University of Jember. We had to use a camera, a map, live weather, state management, and an API we built ourselves.",
          paragraphs: [
            "Mobile Programming gave us the technical requirements. In Application Interface Programming, we had to decide how those features would fit together.",
            "We mapped them to a trip through Jember. A visitor could check the weather, choose a destination, follow a route, and leave a photo review. That gave us a reason to connect the screens to our API and manage their state.",
          ],
        },
        {
          // Gunakan image untuk screenshot di samping setiap contoh kode.
          id: "team",
          heading: "How I split the work and built Home",
          summary: "I split the work between my two teammates, checked in daily, and managed Git. On Home, I used Riverpod to show popular destinations and offer a retry when loading failed.",
          examples: [
            {
              "heading": "Current weather",
              image: {
                src: "assets/j-tour/screen-home.png",
                alt: "The Home header shows 28°C and cloudy conditions above the destination carousel.",
                caption: "Home with sample weather data",
              },
              "paragraphs": [
                "Geolocator gives us the visitor’s current position. Flutter rounds the coordinates to three decimal places and sends them to our weather endpoint. Express requests the conditions from OpenWeather and returns the temperature, sky conditions, icon, and cloud cover."
              ],
              "code": {
                "file": "weather_service.dart",
                "source": "Position position = await Geolocator.getCurrentPosition(\n  locationSettings: const LocationSettings(accuracy: LocationAccuracy.high),\n);\ndouble lat = position.latitude;\ndouble lon = position.longitude;\n\nfinal uri = Uri.parse('${ApiConfig.baseUrl}/weather').replace(\n  queryParameters: {\n    'lat': lat.toStringAsFixed(3),\n    'lon': lon.toStringAsFixed(3),\n  },\n);\nfinal response = await http.get(uri).timeout(const Duration(seconds: 12));"
              }
            },
            {
              "heading": "Loading and retrying on Home",
              image: {
                src: "assets/j-tour/screen-error.png",
                alt: "The failed carousel shows the Coba Lagi button.",
                caption: "The retry action on Home",
              },
              "paragraphs": [
                "Home watches placesProvider. While the request runs, the carousel shows a spinner. If the request fails, Coba Lagi calls refreshPlaces. The carousel then shows the highest-rated destinations first."
              ],
              "code": {
                "file": "homepage.dart",
                "source": "final _homeSectionsProvider = Provider.autoDispose((ref) {\n  final places = ref.watch(placesProvider.select((state) => state.places));\n  return _HomeSections(places);\n});\n\n// Inside _HomeSections\nlate final List<Place> popularPlaces = _popularPlaces();\n\nList<Place> _popularPlaces() {\n  return places.where((place) => (place.rating ?? 0) >= 4.5).toList()\n    ..sort((a, b) => (b.rating ?? 0).compareTo(a.rating ?? 0));\n}\n\n// Inside HomePage.build\nfinal sections = ref.watch(_homeSectionsProvider);\nfinal popularPlacesList = sections.popularPlaces;\n\n// Retry button\nElevatedButton(\n  onPressed: () => ref.read(placesProvider.notifier).refreshPlaces(),\n  child: const Text('Coba Lagi'),\n),"
              }
            },
          ],
          paragraphs: [
            "We had about two months. I divided the features evenly between my teammates and worked on Home, where visitors could check local weather and browse destinations. I used Riverpod to watch the list of places. For our technical exercise, I filtered the popular list to ratings of 4.5 or higher and sorted it by rating.",
            "An empty list and a failed request needed different responses. I showed an empty state when no places qualified and a retry button when loading failed. The retry button lets visitors request the list again without leaving Home.",
          ],
        },
        {
          "id": "carousel-performance",
          "heading": "How much work does one carousel need?",
          "summary": "In a Flutter widget test with 100 sample destinations, median carousel setup time fell by 56%, from 17.51 ms to 7.63 ms. The carousel still loops in both directions.",
          "paragraphs": [
            "I built Home for our travel app. To let visitors swipe in either direction, the original carousel started halfway through a list that repeated every destination 10,000 times. With 100 places, Home created a million references before the visitor saw the first card.",
            "During a later performance review, an AI coding assistant implemented the changes below and ran the tests. The carousel now keeps the page count and uses the modulo operator (%) to pick each card on demand. With five places, page index 6 gives a remainder of 1, so Flutter shows the second destination."
          ],
          "comparison": {
            "metric": "Carousel setup with 100 destinations",
            "before": 17.51,
            "after": 7.63,
            "file": "popular_place_card.dart",
            "previous": "// On every new list of destinations\n_infinitePlaces = List.generate(\n  widget.places.length * _multiplier,\n  (index) => widget.places[index % widget.places.length],\n);\n\n// Inside itemBuilder\nfinal place = _infinitePlaces![index];",
            "current": "static const int _multiplier = 10000;\nint get _pageCount => widget.places.length * _multiplier;\n\n// PageView.builder uses itemCount: _pageCount\n// Inside itemBuilder\nfinal place = widget.places[index % widget.places.length];"
          },
          "examples": [
            {
              "heading": "Keeping the visitor’s place",
              "paragraphs": [
                "A screen size change also rebuilt the five lists on Home. The carousel saw a new list and reset its page controller. Riverpod now reuses the sorted sections until the source list changes. The controller stayed in place across 15 rebuilds.",
                "With 1,000 sample destinations, the median time to retrieve the five sections on a rebuild fell from 0.307 ms to 0.005 ms. The first build still filters and sorts the list."
              ],
              "code": {
                "file": "homepage.dart",
                "source": "final _homeSectionsProvider = Provider.autoDispose((ref) {\n  final places = ref.watch(placesProvider.select((state) => state.places));\n  return _HomeSections(places);\n});\n\n// Inside HomePage.build\nfinal sections = ref.watch(_homeSectionsProvider);\nfinal popularPlacesList = sections.popularPlaces;\nfinal recommendedPlacesList = sections.recommendedPlaces;\nfinal mountainPlacesList = sections.mountainPlaces;\nfinal waterfallPlacesList = sections.waterfallPlaces;\nfinal beachPlacesList = sections.beachPlaces;"
              }
            }
          ],
          "code": {
            "file": "home_test.dart",
            "source": "// Local test helper mounts the carousel and pumps a frame.\nfinal timer = Stopwatch()..start();\nawait show(AutoCarouselPopularPlaces(places: items));\ntimer.stop();\nprint(timer.elapsedMicroseconds / 1000);"
          },
          "takeaway": "The test timed mounting the widget and pumping a frame, with 20 measurements per version after warm-up. With 100 places, setup took 15.07–22.79 ms before and 5.97–13.70 ms after. With five places, the ranges overlapped."
        },
        {
          id: "search",
          heading: "From the feed to Papuma Beach",
          summary: "Once the list loaded, visitors could search by name or browse beaches. Choosing Papuma gave the map a destination and the visitor a route to follow.",
          examples: [
            {
              "heading": "Map and directions",
              image: {
                src: "assets/j-tour/screen-map.png",
                alt: "A route from Ambulu to Pantai Papuma with a distance of 13 km and a travel time of 20 minutes.",
                caption: "Ambulu to Papuma",
                credit: { label: "© OpenStreetMap contributors", url: "https://www.openstreetmap.org/copyright" },
              },
              "paragraphs": [
                "Flutter sends the start and end points to OSRM in longitude, latitude order. We reverse each coordinate pair for LatLng. The map uses OpenStreetMap tiles as its base and draws the route on top."
              ],
              "code": {
                "file": "map_page.dart",
                "source": "final String url =\n    'https://router.project-osrm.org/route/v1/driving/'\n    '${lokasiAwal!.longitude},${lokasiAwal!.latitude};'\n    '${lokasiTujuan.longitude},${lokasiTujuan.latitude}'\n    '?geometries=geojson&overview=full&steps=true';\n\nfinal response = await http.get(Uri.parse(url));\n\nfinal route = data['routes'][0];\nfinal geometry = route['geometry']['coordinates'] as List;\nfinal steps = route['legs'][0]['steps'] as List;\n\nfinal List<LatLng> points = geometry.map((coord) {\n  return LatLng(coord[1].toDouble(), coord[0].toDouble());\n}).toList();\n\nTileLayer(\n  urlTemplate:\n      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',\n  userAgentPackageName: 'com.example.jtour',\n),"
              }
            },
          ],
          paragraphs: [
            "From Home, visitors could open the full list to narrow their options. Someone who already knows Papuma Beach can search for it by name. Someone who only knows they want to visit the coast can start with Pantai and compare the results.",
            "A visitor browsing Pantai can open Pantai Papuma and save it. The Tersimpan tab keeps that shortlist available for the next visit.",
          ],
          images: [
            {
              src: "assets/j-tour/screen-explore.png",
              alt: "Explore screen with a search field and destination cards.",
              caption: "Search by name or location in Explore",
            },
          ],
          code: {
            file: "search_page.dart",
            source: `filtered = filtered
    .where(
      (place) =>
          place.name.toLowerCase().contains(searchQuery.toLowerCase()) ||
          place.location.toLowerCase().contains(
            searchQuery.toLowerCase(),
          ),
    )
    .toList();`,
          },
        },
        {
          id: "reviews",
          heading: "A photo for the next visitor",
          summary: "After the trip, a visitor could attach a photo to a review. Our Flutter form sent the photo, rating, and comment to Express so the next visitor could see them together.",
          examplesLabel: "Follow the photo review from the camera to Firestore",
          examples: [
            {
              "heading": "Camera",
              image: {
                src: "assets/j-tour/screen-camera.png",
                alt: "The photo source sheet offers Kamera and Gallery.",
                caption: "Choosing a photo source in the review form",
              },
              "paragraphs": [
                "Tapping Kamera passes ImageSource.camera to the picker. We ask for an image up to 1,024 pixels on each side. If the visitor takes a photo, setState adds it to the form so they can check it before sending."
              ],
              "code": {
                "file": "write_review_page.dart",
                "source": "_imagePickerOption(\n  icon: Icons.camera_alt,\n  label: 'Kamera',\n  onTap: () => _pickImage(ImageSource.camera),\n),\n\nfinal XFile? image = await _picker.pickImage(\n  source: source,\n  maxWidth: 1024,\n  maxHeight: 1024,\n  imageQuality: 80,\n);\nif (!mounted) return;\nif (image != null) {\n  setState(() {\n    _selectedImages.add(File(image.path));\n  });"
              }
            },
            {
              "heading": "From the form to Riverpod",
              image: {
                src: "assets/j-tour/screen-form.png",
                alt: "A five-star rating and a comment in the review form.",
                caption: "A review ready to submit without a photo",
              },
              "paragraphs": [
                "The form checks for a rating and a comment before sending. It passes the current destination and any photos to the review provider. The visitor can also submit a review without a photo."
              ],
              "code": {
                "file": "write_review_page.dart",
                "source": "final success = await ref\n    .read(reviewProvider.notifier)\n    .createReview(\n      placeId: widget.place.id,\n      userId: userId,\n      userName: userName,\n      rating: _rating.toInt(),\n      comment: _reviewController.text.trim(),\n      images: _selectedImages.isNotEmpty ? _selectedImages : null,\n    );"
              }
            },
            {
              "heading": "While the upload runs",
              image: {
                src: "assets/j-tour/screen-sending.png",
                alt: "The send button is disabled and displays Mengirim while the review is submitted.",
                caption: "The form during submission",
              },
              "paragraphs": [
                "Riverpod sets isSubmitting to true so the form can disable the send button. On success, the new review goes to the top of the list. On failure, the provider records the error and lets the visitor try again."
              ],
              "code": {
                "file": "review_provider.dart",
                "source": "state = state.copyWith(isSubmitting: true, clearError: true);\n\ntry {\n  final newReview = await _reviewService.createReview(\n    placeId: placeId,\n    userId: userId,\n    userName: userName,\n    rating: rating,\n    comment: comment,\n    images: images,\n  );\n\n  // Add the new review to the beginning of the list\n  final updatedReviews = [newReview, ...state.reviews];\n  state = state.copyWith(\n    reviews: updatedReviews,\n    userReview: newReview,\n    isSubmitting: false,\n  );\n  return true;\n} catch (e) {\n  state = state.copyWith(error: e.toString(), isSubmitting: false);\n  return false;\n}"
              }
            },
            {
              "heading": "Our API",
              image: {
                src: "assets/j-tour/screen-attached.png",
                alt: "The review form shows the photo, rating, and comment before submission.",
                caption: "The fields and photo sent to the API",
              },
              "paragraphs": [
                "The review form calls our Express API with a POST request. Flutter sends the destination ID, rating, and comment as fields. The request also carries the selected image files. Express receives those fields and files together at /api/reviews."
              ],
              "code": {
                "file": "review_service.dart",
                "source": "return _save('POST', _url, {\n  'placeId': placeId,\n  'rating': '$rating',\n  if (comment != null) 'comment': comment,\n}, images);\n\nfinal request = http.MultipartRequest(method, Uri.parse(path));\nrequest.fields.addAll(fields);\nfor (final file in files ?? <File>[]) {\n  request.files.add(\n    await http.MultipartFile.fromPath(\n      method == 'POST' ? 'images' : 'newImages',\n      file.path,\n    ),\n  );\n}\nreturn request;"
              }
            },
            {
              "heading": "Receiving the upload",
              image: {
                src: "assets/j-tour/screen-reviews.png",
                alt: "The reviews screen shows a five-star review with a photo.",
                caption: "A sample review as it appears in the app",
              },
              "paragraphs": [
                "Express checks the session before accepting a review. Multer reads up to five files under the images field. The controller takes the author’s identity from the authenticated user and returns the saved review with HTTP 201."
              ],
              "code": {
                "file": "reviewController.js",
                "source": "const reviewData = { ...req.body, userId: req.user.uid, userName: req.user.displayName };\nconst files = req.files || [];\nconst newReview = await reviewService.createReview(reviewData, files);\n\nres.status(201).json({\n  success: true,\n  message: 'Review berhasil ditambahkan',\n  data: newReview,\n});",
              },
              next: {
                heading: "Storing the photo and the review",
                "paragraphs": [
                  "Cloudinary returns a secure URL and a public ID for each upload. Firestore stores those references with the rating and comment. If the write fails, the service attempts to remove the uploaded photos. The service uses one document ID per visitor and destination, so two submissions cannot create duplicate reviews."
                ],
                "code": {
                  "file": "reviewService.js",
                  "source": "const result = await uploadToCloudinary(file.buffer);\nimageUrls.push({\n  url: result.secure_url,\n  publicId: result.public_id,\n});\n\nconst newReviewData = {\n  ...parsedData,\n  images: imageUrls,\n  createdAt: FieldValue.serverTimestamp(),\n  updatedAt: FieldValue.serverTimestamp(),\n};\n\n\ntry {\n  await docRef.create(newReviewData);\n} catch (error) {\n  await Promise.allSettled(imageUrls.map((image) => deleteFromCloudinary(image.publicId)));\n  if (error.code === 6) throw new Error('User already reviewed this place');"
                }
              },
            }
          ],
          paragraphs: [
            "A visitor can add a rating and a comment, then tap Tambah to attach a photo. The form shows the selected image before they submit the review.",
            "The screenshots show the Flutter app with local sample data. Firebase handles sign-in. Our API uploads photos to Cloudinary and stores their references with the review in Firestore. This was where the form and the backend had to agree on the data they exchanged.",
          ],
          takeaway: "As PM, I learned to look beyond individual tasks. A photo review only works when the form, upload endpoint, and saved record agree on what a review contains.",
        },
      ],
    },
    // Healthy Guppy. Screenshot Flutter dengan data lokal ada di assets/healthy-guppy/.
    {
      id: "healthy-guppy",
      name: "Healthy Guppy",
      platform: "Mobile",
      role: "Mobile Developer",
      techStack: [
        "Flutter",
        "Dart",
        "Riverpod",
        "Firebase"
      ],
      description: "I built a Flutter app that helps a guppy breeder schedule feedings, check water temperature, and see alerts while he’s on campus.",
      skills: [
        { highlight: "Critical thinking" },
        " · I used Firestore to send feeder commands. Checking what the app could verify revealed a gap. It could tell the breeder a command was sent, but couldn’t confirm food had fallen.",
      ],
      links: [
        {
          label: "View source on GitHub",
          url: "https://github.com/Mysthios/healthyguppy"
        }
      ],
      covers: [
        {
          src: "assets/healthy-guppy/schedules.png",
          alt: "Weekly feeding schedules"
        },
        {
          src: "assets/healthy-guppy/home.png",
          alt: "Healthy Guppy dashboard"
        },
        {
          src: "assets/healthy-guppy/edit-schedule.png",
          alt: "Editing the feeding time"
        }
      ],
      screenshots: [
        {
          src: "assets/healthy-guppy/home.png",
          alt: "Healthy Guppy dashboard with 86 feedings left, a water temperature of 26°C, and the next feeding at 18:00.",
          caption: "Home with sample readings and the next feeding time"
        },
        {
          src: "assets/healthy-guppy/schedules.png",
          alt: "Feeding times with weekday labels and switches for active schedules.",
          caption: "The 08:00 schedule is paused. The other two are active."
        },
        {
          src: "assets/healthy-guppy/notifications.png",
          alt: "Notification history with a temperature warning and a feeding reminder.",
          caption: "Alerts and reminders"
        }
      ],
      sections: [
        {
          id: "purpose",
          heading: "Who feeds the fish during class?",
          summary: "For our Software Development course, we had to find a client in agroindustry. A fellow student raised guppies. While he was in class, who would feed them, check the water, and watch for birds?",
          paragraphs: [
            "He could plan a feeding before leaving home. The harder part was knowing what needed his attention while he was away. We focused on three things he could act on from campus. When was the next feeding? Was the water too warm or too cold? Had the equipment detected a possible threat?",
            "Our team designed an IoT system around a feeder, a temperature sensor, and an ultrasonic bird deterrent. I built the mobile app, including the screens, scheduling logic, Firestore connections, and notifications. The screenshots show the Flutter interface with local sample data."
          ]
        },
        {
          id: "timeline",
          heading: "The project timeline",
          summary: "Our March–June 2025 plan covered feeding and monitoring, then accounts, then hardware integration. I built the Flutter app, including the dashboard and the commands it sent to the feeder.",
          paragraphs: [
            "In March, we interviewed the breeder and turned his routine into requirements. Our plan put the first sprint between March 24 and May 21, covering the dashboard, feeding schedules, monitoring, and alerts.",
            "The second sprint was scheduled for May 29 to June 10. We added sign-in so the app could load the right person’s schedules. From June 10 to 25, the plan called for assembly, integration, and software and hardware tests.",
            "My first mobile commit was on May 4. I connected Firebase in early May and worked on scheduled notifications by May 24. In June I added account-specific schedules, the feed counter, and monitoring for temperature and pest alerts. My last commit in this version was on June 12."
          ],
          images: [
            {
              src: "assets/healthy-guppy/login.png",
              alt: "The Healthy Guppy email and password sign-in screen.",
              caption: "Account sign-in from the second sprint"
            }
          ]
        },
        {
          id: "schedules",
          heading: "A feeding routine for each account",
          summary: "The breeder could choose the days and time for each feeding and pause a schedule without deleting it. I used Firebase Authentication to identify the owner and Riverpod to keep the schedule list up to date.",
          paragraphs: [
            "The same form handles new and existing schedules. When the breeder edits one, the app fills in its time and selected days. Saving a new schedule records the signed-in user’s ID with the schedule in Firestore.",
            "The list listens to changes for that account. Switching a schedule off keeps it visible for later, while the next-feeding calculation skips it."
          ],
          images: [
            {
              src: "assets/healthy-guppy/edit-schedule.png",
              alt: "The edit dialog shows 12:30 and selected weekdays.",
              caption: "Editing a weekday feeding at 12:30"
            }
          ],
          code: {
            file: "firebase_service.dart",
            commit: "https://github.com/Mysthios/healthyguppy/commit/ee749ba21ff0a2544b390dd2bc58212c5d05f08b",
            source: `Stream<List<JadwalModel>> getJadwal() {
  if (_currentUserId == null) {
    return Stream.value([]);
  }
  return _db
      .collection('jadwal')
      .where('userId', isEqualTo: _currentUserId)
      .orderBy('createdAt', descending: false)
      .snapshots()
      .map((snapshot) {
        return snapshot.docs.map((doc) {
          final data = doc.data();
          return JadwalModel(
            id: doc.id,
            jam: data['jam'],
            menit: data['menit'],
            hari: List<String>.from(data['hari']),
            isActive: data['isActive'] ?? false,
          );
        }).toList();
      });
}`
          }
        },
        {
          id: "feeding",
          heading: "From a scheduled time to a feeder command",
          summary: "On Home, I showed the next active feeding. While the app’s timer was running, it checked the day and time every minute. A match triggered a pair of commands for the feeder through Firestore.",
          paragraphs: [
            "The dashboard checks the remaining times for today first. If none are left, it searches the next seven days. That lets the breeder see the next feeding even after the last one today has passed.",
            "When a schedule matches, the app updates its feed count and calls the IoT service. The service writes buka, waits three seconds by default, then writes tutup. The app did not verify whether food actually fell."
          ],
          images: [
            {
              src: "assets/healthy-guppy/home.png",
              alt: "Healthy Guppy dashboard with 86 feedings left, a water temperature of 26°C, and the next feeding at 18:00.",
              caption: "Home with sample readings and the next feeding time"
            }
          ],
          code: {
            file: "jadwal_checker_service.dart",
            commit: "https://github.com/Mysthios/healthyguppy/commit/2c9379c6b0929197a3288dd66678ed7432fcc3f0",
            source: `final snapshot = await FirebaseFirestore.instance
    .collection('jadwal')
    .where('userId', isEqualTo: _currentUserId)
    .where('isActive', isEqualTo: true)
    .get();
for (var doc in snapshot.docs) {
  final data = doc.data();
  final hariList = List.from(data['hari'] ?? []);
  final jam = data['jam'] ?? 0;
  final menit = data['menit'] ?? 0;
  bool isToday = hariList.any(
    (hari) => hari.toLowerCase() == currentDay.toLowerCase(),
  );
  if (isToday && jam == currentHour && menit == currentMinute) {
    await _kurangiPakanOtomatis();
    await IoTActionService.triggerPakanSequence();
    final title = getNotificationTitle();
    final body = getNotificationBody(jam, menit);
    await NotificationService.showNotification(
      title: title,
      body: body,
    );
    await saveNotificationToDatabase(title, body, now);
  }
}`
          }
        },
        {
          id: "stock",
          heading: "How many feedings are left?",
          summary: "The breeder still had to refill the dispenser by hand. I showed an estimate in feedings. The counter starts at 130 and drops by one when a schedule triggers.",
          paragraphs: [
            "The counter lives on the phone. I used SharedPreferences to keep the value between sessions and limited it to the range from zero to 130. At ten feedings or fewer, the app can warn the breeder to refill.",
            "After topping up the dispenser, the breeder can reset the count from Home. Since the app subtracts a feeding before the device responds, the estimate can drift if a command fails."
          ],
          images: [
            {
              src: "assets/healthy-guppy/refill.png",
              alt: "The feed management sheet offers Reset Sisa Pakan.",
              caption: "Resetting the estimate after a refill"
            }
          ],
          code: {
            file: "sisaPakan_provider.dart",
            commit: "https://github.com/Mysthios/healthyguppy/commit/283dc0d3a989c71bec05cf71d12582e7e3d39adf",
            source: `final newValue = (state - jumlah).clamp(_minPakan, _maxPakan);
state = newValue;
await _saveToPrefs();`
          }
        },
        {
          id: "temperature",
          heading: "When a water reading needs attention",
          summary: "I connected the temperature card to a Firestore stream. At 26°C the card shows green. At 29°C it turns red, and the app can send an alert when the reading changes.",
          paragraphs: [
            "Riverpod passes each sensor update to the dashboard. The card uses green from 25°C to 27°C and orange near the edges of the range. The notification service checks a wider band and sends an alert below 24°C or above 28°C.",
            "The listener compares consecutive readings before requesting an alert. That avoids repeating an identical value. A new reading outside the range can still trigger another warning."
          ],
          images: [
            {
              src: "assets/healthy-guppy/temperature.png",
              alt: "The water temperature card shows 29°C in red and the label Terlalu Tinggi.",
              caption: "A sample reading above the app’s upper limit"
            }
          ],
          code: {
            file: "suhu_provider.dart",
            commit: "https://github.com/Mysthios/healthyguppy/commit/283dc0d3a989c71bec05cf71d12582e7e3d39adf",
            source: `final suhuNotificationProvider = Provider<void>((ref) {
  final notificationService = ref.watch(notificationServiceProvider);
  ref.listen<AsyncValue<SuhuData>>(
    suhuStreamProvider,
    (previous, next) {
      next.whenData((suhuData) {
        if (previous?.value != null &&
            previous!.value!.suhu != suhuData.suhu) {
          notificationService.showSuhuAlert(suhuData);
        }
      });
    },
  );
});`
          }
        },
        {
          "id": "dashboard-performance",
          "heading": "How quickly does the dashboard update?",
          "summary": "In a local Flutter widget test, the median update took 1.5 ms for temperature and 1.8 ms for the next feeding time.",
          "paragraphs": [
            "I alternated between 26°C and 29°C, then between 08.00 and 12.00. After five warm-up rounds, I checked that all 30 readings and 30 schedule changes appeared correctly.",
            "The stopwatch covers a simulated update and the widget test’s frame processing. I used a local stream, sample schedules and an explicit Roboto font. Measuring the time from the sensor to the phone would require the connected hardware and Firestore."
          ],
          "code": {
            "file": "perf_test.dart",
            "source": "final timer = Stopwatch()..start();\nstream.add(SuhuData.fromFirestore({'suhu': temp}));\nawait tester.pump();\nfinal label = find.text('${temp.toStringAsFixed(1)}°C');\nfor (var frame = 1; label.evaluate().isEmpty && frame < 5; frame++) {\n  await tester.pump();\n}\ntimer.stop();\nexpect(label, findsOneWidget);"
          }
        },
        {
          id: "alerts",
          heading: "What happened while the breeder was away?",
          summary: "The app also listened for changes in pest status. I built a notification history so the breeder could review alerts after class.",
          paragraphs: [
            "The monitoring provider watches for a change to Hama Terdeteksi. The device handles the physical deterrent. My part was making the detection visible on the phone.",
            "The history screen orders entries by time, newest first. Looking back at the implementation, I found a gap. The schedule checker writes to notifikasi while the history screen reads notifications. I would test that path end to end and use one collection for both."
          ],
          images: [
            {
              src: "assets/healthy-guppy/notifications.png",
              alt: "Two sample notifications show a high temperature alert and a feeding reminder.",
              caption: "Notification history with sample entries"
            }
          ],
          code: {
            file: "firebase_service.dart",
            commit: "https://github.com/Mysthios/healthyguppy/commit/ee749ba21ff0a2544b390dd2bc58212c5d05f08b",
            source: `Stream<List<NotificationModel>> getNotifications() {
  return _db
      .collection('notifications')
      .orderBy('waktu', descending: true)
      .snapshots()
      .map((snapshot) {
        return snapshot.docs.map((doc) {
          try {
            return NotificationModel.fromFirestore(doc);
          } catch (e) {
            return null;
          }
        }).where((notif) => notif != null).cast<NotificationModel>().toList();
      });
}`
          }
        },
        {
          id: "outcome",
          heading: "What I would verify next",
          summary: "Working with a breeder taught me to distinguish a scheduled action from a confirmed result. I would add a response from the feeder before marking a feeding complete or reducing the count.",
          paragraphs: [
            "The app checks schedules with a running timer. I would move the timing to the device or a service that can keep running when the app closes, then test what happens if the connection drops during a feeding.",
            "The most useful result for our client would be a record that tells him whether the feeder actually ran and when he needs to check it in person."
          ]
        }
      ]
    },
  ],
};
