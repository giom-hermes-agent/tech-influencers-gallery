
// Tech Influencers & Active Posts Dataset
const influencers = [
  {
    id: "mkbhd",
    name: "Marques Brownlee",
    handle: "@MKBHD",
    role: "Tech Creator & Reviewer",
    category: "creators",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    followers: "19.5M",
    links: { x: "https://x.com/MKBHD", youtube: "https://youtube.com/mkbhd" }
  },
  {
    id: "sama",
    name: "Sam Altman",
    handle: "@sama",
    role: "CEO OpenAI",
    category: "ai",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    followers: "3.2M",
    links: { x: "https://x.com/sama" }
  },
  {
    id: "karpathy",
    name: "Andrej Karpathy",
    handle: "@karpathy",
    role: "Founder Eureka Labs, ex-Tesla/OpenAI",
    category: "ai",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    followers: "1.4M",
    links: { x: "https://x.com/karpathy", youtube: "https://youtube.com/@AndrejKarpathy" }
  },
  {
    id: "jensen",
    name: "Jensen Huang",
    handle: "@NVIDIA",
    role: "CEO NVIDIA",
    category: "leaders",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    followers: "Global Leader",
    links: { x: "https://x.com/nvidia" }
  },
  {
    id: "cleo",
    name: "Cleo Abram",
    handle: "@cleoabram",
    role: "Host Huge If True (Tech & Science)",
    category: "creators",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    followers: "2.8M",
    links: { x: "https://x.com/cleoabram", youtube: "https://youtube.com/@cleoabram" }
  },
  {
    id: "demis",
    name: "Demis Hassabis",
    handle: "@demishassabis",
    role: "CEO Google DeepMind (Nobel Prize)",
    category: "ai",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    followers: "850K",
    links: { x: "https://x.com/demishassabis" }
  },
  {
    id: "zuck",
    name: "Mark Zuckerberg",
    handle: "@zuck",
    role: "CEO Meta (Llama, Ray-Ban Meta)",
    category: "leaders",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
    followers: "15M",
    links: { x: "https://www.threads.net/@zuck" }
  },
  {
    id: "lex",
    name: "Lex Fridman",
    handle: "@lexfridman",
    role: "AI Researcher & Podcaster",
    category: "creators",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80",
    followers: "4.1M",
    links: { x: "https://x.com/lexfridman", youtube: "https://youtube.com/@lexfridman" }
  }
];

const posts = [
  {
    id: "post-1",
    authorId: "sama",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    caption: "The progress of frontier AI models is accelerating at an unprecedented pace. The shift towards agentic reasoning and self-improving cognitive systems is happening right now.",
    tags: ["#OpenAI", "#ArtificialIntelligence", "#AGI", "#FutureOfTech"],
    date: "Il y a 2 heures",
    likes: 3420,
    comments: 420
  },
  {
    id: "post-2",
    authorId: "mkbhd",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80",
    caption: "Studio testing setup for the new flagship smart glasses. The form-factor revolution is officially here. Video dropping this Friday with blind audio & camera shootout!",
    tags: ["#MKBHD", "#StudioTour", "#Hardware", "#SmartGlasses"],
    date: "Il y a 4 heures",
    likes: 8940,
    comments: 612
  },
  {
    id: "post-3",
    authorId: "karpathy",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80",
    caption: "Building AI native education platforms from scratch at Eureka Labs. Teaching transformer architectures from raw Python primitives to distributed scaling.",
    tags: ["#AI", "#DeepLearning", "#LLM", "#Coding"],
    date: "Il y a 6 heures",
    likes: 5120,
    comments: 310
  },
  {
    id: "post-4",
    authorId: "jensen",
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1000&q=80",
    caption: "Accelerated computing and AI infrastructure are the foundational engines of the new industrial revolution. Blackwell scale clusters powering sovereign intelligence globally.",
    tags: ["#NVIDIA", "#Blackwell", "#AcceleratedComputing", "#AIChips"],
    date: "Il y a 9 heures",
    likes: 12450,
    comments: 890
  },
  {
    id: "post-5",
    authorId: "cleo",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    caption: "Filming the next episode of Huge If True! We got exclusive access inside a next-gen fusion reactor prototype. Optimism backed by real science is contagious.",
    tags: ["#HugeIfTrue", "#Science", "#CleanEnergy", "#DeepTech"],
    date: "Hier",
    likes: 6730,
    comments: 445
  },
  {
    id: "post-6",
    authorId: "demis",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1000&q=80",
    caption: "AlphaFold 3 and Gemini collaborating on molecular biology breakthroughs. Computational science is transforming how we cure diseases and understand life.",
    tags: ["#DeepMind", "#AlphaFold", "#NobelPrize", "#Biotech"],
    date: "Hier",
    likes: 7890,
    comments: 520
  },
  {
    id: "post-7",
    authorId: "zuck",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80",
    caption: "Testing the upcoming multimodal AI capabilities for Ray-Ban Meta smart glasses. Seeing the world with real-time translation and object grounding seamlessly.",
    tags: ["#Meta", "#Llama", "#SmartGlasses", "#Wearables"],
    date: "Il y a 2 jours",
    likes: 15400,
    comments: 1300
  },
  {
    id: "post-8",
    authorId: "lex",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    caption: "Late night conversation recorded with some of the greatest minds in robotics and physics. Full 4-hour podcast coming this Sunday.",
    tags: ["#LexFridman", "#Podcast", "#Robotics", "#Physics"],
    date: "Il y a 2 jours",
    likes: 9340,
    comments: 810
  }
];

// State
let currentCategory = 'all';
let searchQuery = '';
let isGridView = false;
let likedPosts = JSON.parse(localStorage.getItem('techstars_likes') || '{}');

// Render Stories Avatars
function renderStories() {
  const container = document.getElementById('stories-container');
  container.innerHTML = influencers.map(inf => `
    <div class="flex flex-col items-center space-y-1 cursor-pointer flex-shrink-0 group" onclick="filterByAuthor('${inf.id}')">
      <div class="p-0.5 rounded-full bg-gradient-to-tr from-emerald-400 via-teal-500 to-indigo-500 group-hover:scale-105 transition duration-200">
        <img src="${inf.avatar}" alt="${inf.name}" class="w-14 h-14 rounded-full object-cover border-2 border-slate-950">
      </div>
      <span class="text-[11px] text-slate-300 font-medium truncate max-w-[64px]">${inf.name.split(' ')[0]}</span>
    </div>
  `).join('');
}

// Render Feed Cards
function renderFeed() {
  const feedContainer = document.getElementById('feed-container');
  const gridContainer = document.getElementById('grid-container');
  
  const filtered = posts.filter(post => {
    const author = influencers.find(i => i.id.toLowerCase() === post.authorId.toLowerCase());
    if (!author) return false;
    
    const matchesCategory = (currentCategory === 'all') || (author.category === currentCategory) || (currentCategory === post.authorId.toLowerCase());
    const matchesSearch = searchQuery === '' || 
      author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    feedContainer.innerHTML = `
      <div class="text-center py-16 text-slate-400">
        <i data-lucide="search-x" class="w-12 h-12 mx-auto text-slate-600 mb-3"></i>
        <p class="font-medium">Aucun post ne correspond a votre recherche.</p>
        <button onclick="resetFilters()" class="mt-3 text-xs text-emerald-400 font-semibold underline">Reinitialiser les filtres</button>
      </div>
    `;
    gridContainer.innerHTML = '';
    lucide.createIcons();
    return;
  }

  // Feed View (Cards)
  feedContainer.innerHTML = filtered.map(post => {
    const author = influencers.find(i => i.id.toLowerCase() === post.authorId.toLowerCase());
    const isLiked = !!likedPosts[post.id];
    const likesCount = post.likes + (isLiked ? 1 : 0);

    return `
      <article class="bg-slate-900/90 rounded-2xl overflow-hidden border border-slate-800/80 shadow-xl transition hover:border-slate-700/80">
        <!-- Card Header -->
        <div class="p-3.5 flex items-center justify-between">
          <div class="flex items-center space-x-3 cursor-pointer" onclick="filterByAuthor('${author.id}')">
            <img src="${author.avatar}" alt="${author.name}" class="w-10 h-10 rounded-full object-cover border border-emerald-500/40">
            <div>
              <div class="flex items-center space-x-1">
                <h3 class="font-bold text-sm text-white">${author.name}</h3>
                <i data-lucide="badge-check" class="w-4 h-4 text-emerald-400 fill-emerald-400/20"></i>
              </div>
              <p class="text-[11px] text-slate-400">${author.role}</p>
            </div>
          </div>
          <span class="text-[11px] text-slate-500">${post.date}</span>
        </div>

        <!-- Post Image -->
        <div class="relative cursor-pointer group" onclick="openModal('${post.id}')">
          <img src="${post.image}" alt="${author.name}" class="w-full h-80 object-cover group-hover:brightness-105 transition duration-300">
          <div class="absolute bottom-2 right-2 bg-slate-950/70 backdrop-blur-sm text-[11px] text-white px-2 py-1 rounded-lg flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition">
            <i data-lucide="maximize-2" class="w-3 h-3"></i>
            <span>Agrandir</span>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="p-4 space-y-2.5">
          <!-- Action Buttons -->
          <div class="flex items-center justify-between pb-1">
            <div class="flex items-center space-x-4">
              <button onclick="toggleLike('${post.id}')" class="flex items-center space-x-1.5 transition ${isLiked ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'}">
                <i data-lucide="heart" class="w-5 h-5 ${isLiked ? 'fill-rose-500' : ''}"></i>
                <span class="text-xs font-semibold">${likesCount.toLocaleString()}</span>
              </button>
              <button onclick="openModal('${post.id}')" class="flex items-center space-x-1.5 text-slate-300 hover:text-emerald-400 transition">
                <i data-lucide="message-circle" class="w-5 h-5"></i>
                <span class="text-xs font-semibold">${post.comments}</span>
              </button>
            </div>
            <button onclick="sharePost('${author.name}', '${post.caption}')" class="text-slate-400 hover:text-white transition">
              <i data-lucide="share-2" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Caption -->
          <p class="text-sm text-slate-200 leading-relaxed">${post.caption}</p>

          <!-- Hashtags -->
          <div class="flex flex-wrap gap-1.5 pt-1">
            ${post.tags.map(t => `<span class="text-[11px] font-medium text-emerald-400 hover:underline cursor-pointer" onclick="searchTag('${t}')">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Grid View (Compact)
  gridContainer.innerHTML = filtered.map(post => {
    const author = influencers.find(i => i.id.toLowerCase() === post.authorId.toLowerCase());
    return `
      <div class="relative rounded-xl overflow-hidden aspect-square border border-slate-800 cursor-pointer group" onclick="openModal('${post.id}')">
        <img src="${post.image}" alt="${author.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-2.5">
          <div class="flex items-center space-x-1.5">
            <img src="${author.avatar}" alt="${author.name}" class="w-5 h-5 rounded-full object-cover">
            <span class="text-[11px] font-semibold text-white truncate">${author.name.split(' ')[0]}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
}

// Like System
function toggleLike(postId) {
  if (likedPosts[postId]) {
    delete likedPosts[postId];
  } else {
    likedPosts[postId] = true;
  }
  localStorage.setItem('techstars_likes', JSON.stringify(likedPosts));
  renderFeed();
}

// Share System (Web Share API)
function sharePost(author, text) {
  if (navigator.share) {
    navigator.share({
      title: `${author} sur TechStars`,
      text: text,
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(`${author}: "${text}" - ${window.location.href}`);
    alert("Lien et resume copies dans le presse-papier !");
  }
}

// Modal View
function openModal(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  const author = influencers.find(i => i.id.toLowerCase() === post.authorId.toLowerCase());

  document.getElementById('modal-img').src = post.image;
  document.getElementById('modal-caption').innerText = post.caption;
  document.getElementById('modal-date').innerText = post.date;
  
  document.getElementById('modal-author-header').innerHTML = `
    <img src="${author.avatar}" class="w-8 h-8 rounded-full object-cover">
    <div>
      <h4 class="font-bold text-xs text-white">${author.name}</h4>
      <span class="text-[10px] text-emerald-400">${author.role}</span>
    </div>
  `;

  document.getElementById('modal-tags').innerHTML = post.tags.map(t => `
    <span class="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-emerald-400">${t}</span>
  `).join('');

  document.getElementById('modal-links').innerHTML = Object.entries(author.links).map(([k, url]) => `
    <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-emerald-400 hover:underline capitalize">
      ${k === 'x' ? 'Profile X' : k} ↗
    </a>
  `).join('');

  document.getElementById('photo-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeModal() {
  document.getElementById('photo-modal').classList.add('hidden');
}

// Event Listeners & Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('bg-emerald-500', 'text-slate-950');
      b.classList.add('bg-slate-800/80', 'text-slate-300');
    });
    btn.classList.add('bg-emerald-500', 'text-slate-950');
    btn.classList.remove('bg-slate-800/80', 'text-slate-300');

    currentCategory = btn.dataset.category;
    renderFeed();
  });
});

function filterByAuthor(authorId) {
  currentCategory = authorId.toLowerCase();
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.remove('bg-emerald-500', 'text-slate-950');
    b.classList.add('bg-slate-800/80', 'text-slate-300');
  });
  renderFeed();
}

function searchTag(tag) {
  searchQuery = tag;
  document.getElementById('search-input').value = tag;
  document.getElementById('search-bar').classList.remove('hidden');
  renderFeed();
}

function resetFilters() {
  currentCategory = 'all';
  searchQuery = '';
  document.getElementById('search-input').value = '';
  document.querySelector('.filter-btn[data-category="all"]').click();
}

// Search Toggle
document.getElementById('search-toggle-btn').addEventListener('click', () => {
  const bar = document.getElementById('search-bar');
  bar.classList.toggle('hidden');
  if (!bar.classList.contains('hidden')) {
    document.getElementById('search-input').focus();
  }
});

document.getElementById('search-input').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderFeed();
});

// View Toggle (Grid vs Feed)
document.getElementById('view-toggle-btn').addEventListener('click', () => {
  isGridView = !isGridView;
  const feed = document.getElementById('feed-container');
  const grid = document.getElementById('grid-container');
  const icon = document.getElementById('view-icon');

  if (isGridView) {
    feed.classList.add('hidden');
    grid.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'list');
  } else {
    feed.classList.remove('hidden');
    grid.classList.add('hidden');
    icon.setAttribute('data-lucide', 'layout-grid');
  }
  lucide.createIcons();
});

// Modal Close
document.getElementById('modal-close-btn').addEventListener('click', closeModal);
document.getElementById('photo-modal').addEventListener('click', (e) => {
  if (e.target.id === 'photo-modal') closeModal();
});

// Init
renderStories();
renderFeed();
