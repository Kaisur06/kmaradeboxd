import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  Film,
  Play,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  Check,
  SlidersHorizontal,
  Settings,
  Copy,
  ChevronDown,
  ChevronUp,
  Sparkles,
  AlertCircle,
  Loader2,
  Clapperboard,
  EyeOff,
  Download,
  Upload,
  User,
  LogOut,
  Trophy,
  ThumbsDown,
  Calendar,
  Award,
  BarChart3,
  KeyRound,
  Info
} from 'lucide-react';

// ============================================================================
// 1. CATALOGUE LOCAL ENRICHI (24 FILMS CULTES FR / EN)
// ============================================================================
const DEMO_CATALOG = [
  {
    imdb_id: 'tt0133093',
    tmdb_id: 603,
    title_fr: 'Matrix',
    original_title: 'The Matrix',
    year: 1999,
    genres: ['Science-Fiction', 'Action'],
    directors: ['Lana Wachowski', 'Lilly Wachowski'],
    synopsis:
      'Programmeur anonyme dans un service administratif le jour, Thomas Anderson devient Neo la nuit venue. Contacté par Morpheus, il découvre que le monde dans lequel il vit n’est qu’une simulation virtuelle.',
    cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving', 'Joe Pantoliano'],
    poster_path: 'https://image.tmdb.org/t/p/w500/pEoqbqtLc4CcwDUDqxmEDSWpWTZ.jpg',
    imdb_rating: '8.7',
    rt_rating: '83%',
    letterboxd_rating: '4.2',
    youtube_trailer_id: 'vKQi3bBA1y8',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt6751668',
    tmdb_id: 496243,
    title_fr: 'Parasite',
    original_title: 'Gisaengchung',
    year: 2019,
    genres: ['Thriller', 'Comédie noire', 'Drame'],
    directors: ['Bong Joon-ho'],
    synopsis:
      'Toute la famille de Ki-taek est au chômage et s’intéresse fortement au train de vie de la richissime famille Park. Un jour, leur fils réussit à donner des cours d’anglais chez les Park : c’est le début d’un engrenage incontrôlable.',
    cast: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik', 'Park So-dam'],
    poster_path: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    imdb_rating: '8.5',
    rt_rating: '99%',
    letterboxd_rating: '4.6',
    youtube_trailer_id: '5xH0HfJHsaY',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0816692',
    tmdb_id: 157336,
    title_fr: 'Interstellar',
    original_title: 'Interstellar',
    year: 2014,
    genres: ['Science-Fiction', 'Drame', 'Aventure'],
    directors: ['Christopher Nolan'],
    synopsis:
      'Dans un futur proche où la Terre devient inhabitable, un groupe d’explorateurs utilise un trou de ver récemment découvert pour franchir les limites du voyage spatial humain et trouver une nouvelle planète habitable.',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine', 'Matt Damon'],
    poster_path: 'https://image.tmdb.org/t/p/w500/1pnigkWWy8W032o9TKDneBa3eVK.jpg',
    imdb_rating: '8.7',
    rt_rating: '73%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: 'VaOijhK3CRU',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0245429',
    tmdb_id: 129,
    title_fr: 'Le Voyage de Chihiro',
    original_title: 'Spirited Away',
    year: 2001,
    genres: ['Animation', 'Fantastique', 'Aventure'],
    directors: ['Hayao Miyazaki'],
    synopsis:
      'Chihiro, une fillette de 10 ans, s’égare avec ses parents dans un village fantôme peuplé d’esprits. Lorsque ses parents sont transformés en cochons, elle doit travailler dans des bains publics magiques pour les délivrer.',
    cast: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki', 'Takashi Naito', 'Yasuko Sawaguchi'],
    poster_path: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    imdb_rating: '8.6',
    rt_rating: '96%',
    letterboxd_rating: '4.5',
    youtube_trailer_id: 'ByXuk9QqQkk',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt0110912',
    tmdb_id: 680,
    title_fr: 'Pulp Fiction',
    original_title: 'Pulp Fiction',
    year: 1994,
    genres: ['Crime', 'Thriller'],
    directors: ['Quentin Tarantino'],
    synopsis:
      'L’odyssée sanglante et burlesque de petits malfrats dans la jungle de Hollywood à travers trois histoires qui s’entremêlent : deux tueurs à gages philosophes, la femme d’un parrain et un boxeur sur le déclin.',
    cast: ['John Travolta', 'Samuel L. Jackson', 'Uma Thurman', 'Bruce Willis', 'Ving Rhames'],
    poster_path: 'https://image.tmdb.org/t/p/w500/4TBdF7nFw2aFNM0gi8x0mQ4v6hF.jpg',
    imdb_rating: '8.9',
    rt_rating: '92%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 's7EdQ4FqbhY',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt1375666',
    tmdb_id: 27205,
    title_fr: 'Inception',
    original_title: 'Inception',
    year: 2010,
    genres: ['Science-Fiction', 'Thriller', 'Action'],
    directors: ['Christopher Nolan'],
    synopsis:
      'Dom Cobb est un voleur expérimenté dans l’art périlleux de l’extraction : sa spécialité consiste à s’approprier les secrets les plus précieux enfouis au plus profond du subconscient pendant le rêve.',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy', 'Marion Cotillard'],
    poster_path: 'https://image.tmdb.org/t/p/w500/aej3LRUga5rhgkmRP6XMFw3ejbl.jpg',
    imdb_rating: '8.8',
    rt_rating: '87%',
    letterboxd_rating: '4.2',
    youtube_trailer_id: 'CPTIgILtna8',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt0120737',
    tmdb_id: 120,
    title_fr: "Le Seigneur des Anneaux : La Communauté de l'Anneau",
    original_title: 'The Lord of the Rings: The Fellowship of the Ring',
    year: 2001,
    genres: ['Fantastique', 'Aventure', 'Action'],
    directors: ['Peter Jackson'],
    synopsis:
      'Un jeune Hobbit, Frodon Sacquet, hérite d’un anneau. Bien loin d’être une simple babiole, il s’agit de l’Anneau Unique, un instrument de pouvoir absolu qui permettrait à Sauron de régner sur la Terre du Milieu.',
    cast: ['Elijah Wood', 'Ian McKellen', 'Viggo Mortensen', 'Sean Astin', 'Cate Blanchett', 'Orlando Bloom'],
    poster_path: 'https://image.tmdb.org/t/p/w500/5OPg6M0yHr21Ovs1fni2H1xpKuF.jpg',
    imdb_rating: '8.9',
    rt_rating: '92%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: 'V75dMMIW2B4',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt2582802',
    tmdb_id: 244786,
    title_fr: 'Whiplash',
    original_title: 'Whiplash',
    year: 2014,
    genres: ['Drame', 'Musique'],
    directors: ['Damien Chazelle'],
    synopsis:
      'Andrew, 19 ans, rêve de devenir l’un des meilleurs batteurs de jazz de sa génération. Mais la concurrence est rude au conservatoire de Manhattan où il s’entraîne sous la férule impitoyable de Terence Fletcher.',
    cast: ['Miles Teller', 'J.K. Simmons', 'Paul Reiser', 'Melissa Benoist', 'Austin Stowell'],
    poster_path: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg',
    imdb_rating: '8.5',
    rt_rating: '94%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: '7d_jQycdQGo',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt1856101',
    tmdb_id: 335984,
    title_fr: 'Blade Runner 2049',
    original_title: 'Blade Runner 2049',
    year: 2017,
    genres: ['Science-Fiction', 'Drame', 'Thriller'],
    directors: ['Denis Villeneuve'],
    synopsis:
      'En 2049, l’officier K, un Blade Runner, met au jour un secret enfoui depuis longtemps qui pourrait plonger ce qu’il reste de la société dans le chaos. Sa découverte le mène sur la piste de Rick Deckard.',
    cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas', 'Sylvia Hoeks', 'Robin Wright'],
    poster_path: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    imdb_rating: '8.0',
    rt_rating: '88%',
    letterboxd_rating: '4.1',
    youtube_trailer_id: 'gCcx85zbxz4',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0364569',
    tmdb_id: 670,
    title_fr: 'Oldboy',
    original_title: 'Oldeuboi',
    year: 2003,
    genres: ['Thriller', 'Drame', 'Action'],
    directors: ['Park Chan-wook'],
    synopsis:
      'À la fin des années 80, Oh Dae-soo, un père de famille sans histoire, est enlevé et séquestré pendant quinze ans sans aucune explication. Relâché brusquement, il n’a que cinq jours pour découvrir la vérité.',
    cast: ['Choi Min-sik', 'Yoo Ji-tae', 'Kang Hye-jung', 'Kim Byeong-ok', 'Oh Dal-su'],
    poster_path: 'https://image.tmdb.org/t/p/w500/pWDtjs568ZfOTMbURQBYuT4Qxka.jpg',
    imdb_rating: '8.3',
    rt_rating: '83%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: '2HkjrJ6IK5E',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0113247',
    tmdb_id: 406,
    title_fr: 'La Haine',
    original_title: 'La Haine',
    year: 1995,
    genres: ['Drame', 'Crime'],
    directors: ['Mathieu Kassovitz'],
    synopsis:
      'Trois copains d’une banlieue ordinaire traînent leur ennui et leur jeunesse qui se perd au lendemain d’une nuit d’émeutes. Ils vont vivre la journée la plus importante de leur vie.',
    cast: ['Vincent Cassel', 'Hubert Koundé', 'Saïd Taghmaoui', 'Abdel Ahmed Ghili', 'Benoît Magimel'],
    poster_path: 'https://image.tmdb.org/t/p/w500/b34jPzmB0wZy7EjUZoleX88r6r2.jpg',
    imdb_rating: '8.1',
    rt_rating: '96%',
    letterboxd_rating: '4.5',
    youtube_trailer_id: 'G3pM8s0a-d0',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt0166924',
    tmdb_id: 1018,
    title_fr: 'Mulholland Drive',
    original_title: 'Mulholland Drive',
    year: 2001,
    genres: ['Thriller', 'Drame', 'Mystère'],
    directors: ['David Lynch'],
    synopsis:
      'À Hollywood, durant la nuit, Rita devient amnésique suite à un accident de voiture sur la route de Mulholland Drive. Elle fait la rencontre de Betty, une jeune actrice fraîchement débarquée pleine de rêves.',
    cast: ['Naomi Watts', 'Laura Harring', 'Justin Theroux', 'Ann Miller', 'Robert Forster'],
    poster_path: 'https://image.tmdb.org/t/p/w500/tVxGt7uffLVhIIcwuldXOMpFBPX.jpg',
    imdb_rating: '7.9',
    rt_rating: '84%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'jbZJ487oJlY',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt15239678',
    tmdb_id: 693134,
    title_fr: 'Dune : Deuxième Partie',
    original_title: 'Dune: Part Two',
    year: 2024,
    genres: ['Science-Fiction', 'Aventure'],
    directors: ['Denis Villeneuve'],
    synopsis:
      'Paul Atreides s’unit à Chani et aux Fremen pour mener la révolte contre ceux qui ont détruit sa famille. Devant choisir entre l’amour de sa vie et le destin de l’univers, il tente d’empêcher un terrible futur.',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem', 'Austin Butler'],
    poster_path: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    imdb_rating: '8.5',
    rt_rating: '92%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: 'Way9Dexny3w',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0068646',
    tmdb_id: 238,
    title_fr: 'Le Parrain',
    original_title: 'The Godfather',
    year: 1972,
    genres: ['Crime', 'Drame'],
    directors: ['Francis Ford Coppola'],
    synopsis:
      'En 1945, à New York, les Corleone sont une des cinq familles de la mafia. Don Vito Corleone marie sa fille, tandis que son plus jeune fils Michael, héros de guerre, refuse d’abord de se mêler aux affaires familiales.',
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan', 'Robert Duvall', 'Diane Keaton'],
    poster_path: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    imdb_rating: '9.2',
    rt_rating: '97%',
    letterboxd_rating: '4.6',
    youtube_trailer_id: 'sY1S34973zA',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt23289160',
    tmdb_id: 940721,
    title_fr: 'Godzilla Minus One',
    original_title: 'Gojira -1.0',
    year: 2023,
    genres: ['Science-Fiction', 'Action', 'Drame'],
    directors: ['Takashi Yamazaki'],
    synopsis:
      'Dans un Japon d’après-guerre déjà dévasté et au bord du gouffre, une menace colossale surgit des profondeurs de l’océan. Des citoyens ordinaires s’unissent pour survivre face à Godzilla.',
    cast: ['Ryunosuke Kamiki', 'Minami Hamabe', 'Yuki Yamada', 'Munetaka Aoki', 'Hidetaka Yoshioka'],
    poster_path: 'https://image.tmdb.org/t/p/w500/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg',
    imdb_rating: '7.7',
    rt_rating: '98%',
    letterboxd_rating: '4.1',
    youtube_trailer_id: 'r7DqccP1Q_4',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0137523',
    tmdb_id: 550,
    title_fr: 'Fight Club',
    original_title: 'Fight Club',
    year: 1999,
    genres: ['Drame', 'Thriller'],
    directors: ['David Fincher'],
    synopsis:
      'Le narrateur, sans identité précise, vit seul et souffre d’insomnie chronique. Sa rencontre avec Tyler Durden, vendeur de savon charismatique et anarchiste, va bouleverser son existence à travers un club de combat clandestin.',
    cast: ['Edward Norton', 'Brad Pitt', 'Helena Bonham Carter', 'Meat Loaf', 'Jared Leto'],
    poster_path: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    imdb_rating: '8.8',
    rt_rating: '79%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'SUXWAEX2jlg',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0468569',
    tmdb_id: 155,
    title_fr: 'The Dark Knight : Le Chevalier Noir',
    original_title: 'The Dark Knight',
    year: 2008,
    genres: ['Action', 'Crime', 'Thriller'],
    directors: ['Christopher Nolan'],
    synopsis:
      'Avec l’aide du lieutenant Jim Gordon et du procureur Harvey Dent, Batman entreprend de démanteler les organisations criminelles de Gotham. Mais un génie du crime anarchiste, le Joker, sème le chaos.',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine', 'Gary Oldman'],
    poster_path: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    imdb_rating: '9.0',
    rt_rating: '94%',
    letterboxd_rating: '4.5',
    youtube_trailer_id: 'EXeTwQWrcwY',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt0088763',
    tmdb_id: 105,
    title_fr: 'Retour vers le futur',
    original_title: 'Back to the Future',
    year: 1985,
    genres: ['Science-Fiction', 'Comédie', 'Aventure'],
    directors: ['Robert Zemeckis'],
    synopsis:
      'En 1985, Marty McFly est accidentellement propulsé en 1955 à bord d’une DeLorean modifiée par son ami le savant fou Doc Brown. Il doit s’assurer que ses futurs parents tombent amoureux pour ne pas disparaître.',
    cast: ['Michael J. Fox', 'Christopher Lloyd', 'Lea Thompson', 'Crispin Glover', 'Thomas F. Wilson'],
    poster_path: 'https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg',
    imdb_rating: '8.5',
    rt_rating: '93%',
    letterboxd_rating: '4.2',
    youtube_trailer_id: 'qvsgGtivCgs',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0078748',
    tmdb_id: 348,
    title_fr: 'Alien : Le Huitième Passager',
    original_title: 'Alien',
    year: 1979,
    genres: ['Science-Fiction', 'Horreur', 'Thriller'],
    directors: ['Ridley Scott'],
    synopsis:
      'Le vaisseau commercial Nostromo capte un signal de détresse provenant d’une planète inconnue. L’équipage y découvre une forme de vie extraterrestre redoutable qui s’infiltre à bord.',
    cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt', 'Ian Holm', 'Harry Dean Stanton'],
    poster_path: 'https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg',
    imdb_rating: '8.5',
    rt_rating: '93%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'LjLamj-b0I8',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0114369',
    tmdb_id: 807,
    title_fr: 'Seven',
    original_title: 'Se7en',
    year: 1995,
    genres: ['Crime', 'Thriller', 'Mystère'],
    directors: ['David Fincher'],
    synopsis:
      'À sept jours de la retraite, l’inspecteur Somerset fait équipe avec le jeune et impulsif David Mills pour traquer un tueur en série méthodique qui met en scène ses crimes selon les sept péchés capitaux.',
    cast: ['Brad Pitt', 'Morgan Freeman', 'Gwyneth Paltrow', 'Kevin Spacey', 'R. Lee Ermey'],
    poster_path: 'https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg',
    imdb_rating: '8.6',
    rt_rating: '83%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'znmZoVkCjpI',
    accent_color: '#FF8000'
  },
  {
    imdb_id: 'tt0102926',
    tmdb_id: 274,
    title_fr: 'Le Silence des Agneaux',
    original_title: 'The Silence of the Lambs',
    year: 1991,
    genres: ['Thriller', 'Crime', 'Drame'],
    directors: ['Jonathan Demme'],
    synopsis:
      'Un psychopathe connu sous le nom de Buffalo Bill sème la terreur dans le Middle West. Pour le capturer, la jeune stagiaire du FBI Clarice Starling doit solliciter l’aide du brillant et terrifiant Dr Hannibal Lecter.',
    cast: ['Jodie Foster', 'Anthony Hopkins', 'Scott Glenn', 'Ted Levine', 'Anthony Heald'],
    poster_path: 'https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg',
    imdb_rating: '8.6',
    rt_rating: '95%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'W6Mm8Sbe__o',
    accent_color: '#40BCF4'
  },
  {
    imdb_id: 'tt0107290',
    tmdb_id: 329,
    title_fr: 'Jurassic Park',
    original_title: 'Jurassic Park',
    year: 1993,
    genres: ['Aventure', 'Science-Fiction', 'Action'],
    directors: ['Steven Spielberg'],
    synopsis:
      'Le milliardaire John Hammond réussit à cloner des dinosaures sur une île isolée pour créer un parc d’attractions unique. Mais une panne de sécurité transforme la visite inaugurale en lutte pour la survie.',
    cast: ['Sam Neill', 'Laura Dern', 'Jeff Goldblum', 'Richard Attenborough', 'Samuel L. Jackson'],
    poster_path: 'https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg',
    imdb_rating: '8.2',
    rt_rating: '91%',
    letterboxd_rating: '4.1',
    youtube_trailer_id: 'lc0UehYemQA',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0119698',
    tmdb_id: 128,
    title_fr: 'Princesse Mononoké',
    original_title: 'Princess Mononoke',
    year: 1997,
    genres: ['Animation', 'Fantastique', 'Aventure'],
    directors: ['Hayao Miyazaki'],
    synopsis:
      'Frappé par une malédiction mortelle, le jeune guerrier Ashitaka part vers l’ouest pour trouver un remède. Il se retrouve au cœur d’une guerre sans merci entre les esprits de la forêt et une cité minière.',
    cast: ['Yoji Matsuda', 'Yuriko Ishida', 'Yuko Tanaka', 'Kaoru Kobayashi', 'Akihiro Miwa'],
    poster_path: 'https://image.tmdb.org/t/p/w500/cMYCDADoLKLbB83g4WnJegaZimC.jpg',
    imdb_rating: '8.3',
    rt_rating: '93%',
    letterboxd_rating: '4.4',
    youtube_trailer_id: '4OiMOHRDs14',
    accent_color: '#00E054'
  },
  {
    imdb_id: 'tt0361748',
    tmdb_id: 16869,
    title_fr: 'Inglourious Basterds',
    original_title: 'Inglourious Basterds',
    year: 2009,
    genres: ['Guerre', 'Drame', 'Thriller'],
    directors: ['Quentin Tarantino'],
    synopsis:
      'Dans la France occupée de 1940, Shosanna Dreyfus assiste à l’exécution de sa famille par le colonel Hans Landa. Quelques années plus tard, un commando américain et la jeune femme convergent vers la même première de cinéma à Paris.',
    cast: ['Brad Pitt', 'Mélanie Laurent', 'Christoph Waltz', 'Eli Roth', 'Michael Fassbender'],
    poster_path: 'https://image.tmdb.org/t/p/w500/7sfbEnaARXDDhKm0CZ7D7uc2sbo.jpg',
    imdb_rating: '8.4',
    rt_rating: '89%',
    letterboxd_rating: '4.3',
    youtube_trailer_id: 'KnrRy6kSFF0',
    accent_color: '#FF8000'
  }
];

const SIMULATED_LETTERBOXD_RATINGS = {
  tt0133093: 4.5,
  tt6751668: 5.0,
  tt0816692: 4.5,
  tt0245429: 5.0,
  tt0110912: 4.5,
  tt1375666: 4.5,
  tt0120737: 5.0,
  tt2582802: 4.5,
  tt1856101: 4.5,
  tt0364569: 4.5,
  tt0113247: 4.5,
  tt0166924: 4.0,
  tt15239678: 4.5,
  tt0068646: 5.0,
  tt23289160: 4.0,
  tt0137523: 4.5,
  tt0468569: 4.5,
  tt0088763: 4.0,
  tt0078748: 4.5,
  tt0114369: 4.5,
  tt0102926: 4.5,
  tt0107290: 4.0,
  tt0119698: 4.5,
  tt0361748: 4.5
};

const CRITERIA = [
  { key: 'score_scenario', label: 'Scénario', desc: 'Structure, dialogues et écriture' },
  { key: 'score_realisation', label: 'Réalisation', desc: 'Mise en scène, rythme et direction' },
  { key: 'score_acting', label: 'Casting / Acting', desc: 'Justesse et présence des interprètes' },
  { key: 'score_visuel', label: 'Visuel / Photographie', desc: 'Lumière, cadres et direction artistique' },
  { key: 'score_bande_son', label: 'Bande Son', desc: 'Musique originale et design sonore' }
];

const DEFAULT_SCORES = {
  score_scenario: 7.5,
  score_realisation: 7.5,
  score_acting: 7.5,
  score_visuel: 7.5,
  score_bande_son: 7.5
};

const STORAGE_KEY = 'kmaradeboxd_state_v1';
const LEGACY_STORAGE_KEY = 'cinenote_state_v1';

const ENV_EXAMPLE_TEXT = `# Clés API optionnelles pour le mode Live (TMDB & OMDb)
VITE_TMDB_API_KEY=votre_cle_tmdb_ici
VITE_OMDB_API_KEY=votre_cle_omdb_ici`;

// ============================================================================
// 2. UTILITAIRES : NORMALISATION, LOCALSTORAGE FIABLE, SEED KB1/CN1
// ============================================================================

/** Normalise une chaîne (sans accents, en minuscules) pour la recherche FR/EN */
function normalizeText(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/** Teste si localStorage est disponible (peut être bloqué dans certaines iframes) */
function isLocalStorageAvailable() {
  try {
    const testKey = '__kb_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/** Lecture initiale paresseuse (ne jamais écraser avant d'avoir lu) */
function readPersistedState() {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed;
  } catch {
    // Stockage bloqué ou corrompu
  }
  return null;
}

/** Encodage UTF-8 sûr vers Base64 pour la Seed portable KB1-... */
function encodeSeed(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `KB1-${base64}`;
}

/** Décodage d'une Seed KB1-... ou CN1-... (rétrocompatible) */
function decodeSeed(seedString) {
  const cleaned = seedString.trim();
  if (!cleaned.startsWith('KB1-') && !cleaned.startsWith('CN1-')) {
    throw new Error('La seed doit commencer par KB1- (ou CN1-).');
  }
  const b64 = cleaned.slice(4).replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const json = new TextDecoder().decode(bytes);
  const data = JSON.parse(json);
  if (!data || typeof data !== 'object' || !data.u) {
    throw new Error('Contenu de la seed invalide.');
  }
  return data;
}

/** Formatte une année en libellé de décennie (ex. 1999 -> "Années 90", 2014 -> "Années 2010") */
function formatDecade(year) {
  const y = Number(year);
  if (!y || Number.isNaN(y)) return null;
  const dec = Math.floor(y / 10) * 10;
  if (dec >= 1920 && dec <= 1990) {
    return `Années ${String(dec).slice(2)}`;
  }
  return `Années ${dec}`;
}

// ============================================================================
// 3. COMPOSANTS UI RÉUTILISABLES
// ============================================================================

function MoviePoster({ src, title, year, directors = [], accent = '#00E054', className = '', compact = false }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (!src || imgError) {
    return (
      <div
        className={`relative aspect-[2/3] w-full overflow-hidden rounded-md border border-[#2C3440] bg-gradient-to-b from-[#1C2228] via-[#181E24] to-[#111519] flex flex-col justify-between ${
          compact ? 'p-2' : 'p-3.5'
        } select-none shadow-lg ${className}`}
      >
        <div className="absolute inset-x-0 top-0 h-1 opacity-80" style={{ backgroundColor: accent }} />
        {!compact && (
          <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-[#8996A3]">
            <span>{year || 'CINÉMA'}</span>
            <Clapperboard className="w-3 h-3 opacity-60" />
          </div>
        )}
        <div className="my-auto text-center px-0.5">
          <p
            className={`font-serif font-semibold text-[#F0F4F8] leading-snug ${
              compact ? 'text-[10px] line-clamp-3' : 'text-lg sm:text-xl line-clamp-4'
            }`}
          >
            {title}
          </p>
          {!compact && directors.length > 0 && (
            <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#9AB] truncate">
              {directors[0]}
            </p>
          )}
        </div>
        {!compact && (
          <div className="flex justify-center gap-1 opacity-60">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF8000]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E054]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#40BCF4]" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[2/3] w-full overflow-hidden rounded-md border border-white/10 bg-[#1C2228] shadow-xl ${className}`}
    >
      <img
        src={src}
        alt={`Affiche de ${title}`}
        onError={() => setImgError(true)}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

function LetterboxdStars({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <span className="inline-flex items-center gap-0.5 text-[#00E054]" aria-label={`${rating} sur 5`}>
      {Array.from({ length: fullStars }).map((_, idx) => (
        <span key={idx} className="text-xs leading-none">★</span>
      ))}
      {hasHalf && <span className="text-xs leading-none">½</span>}
    </span>
  );
}

function TrailerModal({ isOpen, onClose, youtubeId, movieTitle }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Bande-annonce de ${movieTitle}`}
    >
      <div
        className="relative w-full max-w-4xl rounded-xl border border-white/10 bg-[#14181C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#2C3440]">
          <div className="flex items-center gap-2 min-w-0">
            <Play className="w-4 h-4 text-[#00E054] shrink-0 fill-current" />
            <h3 className="text-sm font-medium text-white truncate">
              Bande-annonce — <span className="font-serif text-[#D8E0E8]">{movieTitle}</span>
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9AB] hover:text-white hover:bg-[#2C3440] transition-colors"
            aria-label="Fermer la bande-annonce"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {youtubeId ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={`Bande-annonce ${movieTitle}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#9AB] gap-2 p-6 text-center">
              <Film className="w-10 h-10 opacity-40" />
              <p className="text-sm">Aucune bande-annonce YouTube disponible pour ce film.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Modale de création de compte par Pseudo ou chargement d'une Seed KB1-/CN1- */
function AccountModal({ isOpen, onClose, onCreateAccount, onImportSeed }) {
  const [tab, setTab] = useState('create'); // 'create' | 'seed'
  const [pseudo, setPseudo] = useState('');
  const [lbPseudo, setLbPseudo] = useState('');
  const [seedInput, setSeedInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    const cleaned = pseudo.trim();
    if (!cleaned) {
      setError('Veuillez choisir un pseudo.');
      return;
    }
    onCreateAccount(cleaned, lbPseudo.trim().replace(/^@/, ''));
    setPseudo('');
    setLbPseudo('');
    onClose();
  };

  const handleSubmitSeed = (e) => {
    e.preventDefault();
    try {
      onImportSeed(seedInput);
      setSeedInput('');
      onClose();
    } catch (err) {
      setError(err.message || 'Seed invalide.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md rounded-xl border border-[#2C3440] bg-[#1C2228] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#2C3440]">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#00E054]" />
            <h3 className="text-sm font-semibold text-white">Compte Kmaradeboxd</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9AB] hover:text-white hover:bg-[#2C3440]"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-[#2C3440] bg-[#14181C]/60">
          <button
            onClick={() => {
              setTab('create');
              setError('');
            }}
            className={`flex-1 py-2.5 text-xs font-semibold transition-colors ${
              tab === 'create'
                ? 'text-[#00E054] border-b-2 border-[#00E054] bg-[#1C2228]'
                : 'text-[#8996A3] hover:text-white'
            }`}
          >
            Nouveau compte (Pseudo)
          </button>
          <button
            onClick={() => {
              setTab('seed');
              setError('');
            }}
            className={`flex-1 py-2.5 text-xs font-semibold transition-colors ${
              tab === 'seed'
                ? 'text-[#40BCF4] border-b-2 border-[#40BCF4] bg-[#1C2228]'
                : 'text-[#8996A3] hover:text-white'
            }`}
          >
            Charger une Seed
          </button>
        </div>

        <div className="p-5">
          {error && (
            <div className="mb-4 p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {tab === 'create' ? (
            <form onSubmit={handleSubmitCreate} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#9AB] mb-1.5">
                  Votre pseudo *
                </label>
                <input
                  type="text"
                  value={pseudo}
                  onChange={(e) => setPseudo(e.target.value)}
                  placeholder="ex. Kmarade42"
                  autoFocus
                  className="w-full bg-[#14181C] border border-[#2C3440] focus:border-[#00E054] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#566370] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#9AB] mb-1.5">
                  Pseudo Letterboxd (optionnel)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#678]">@</span>
                  <input
                    type="text"
                    value={lbPseudo}
                    onChange={(e) => setLbPseudo(e.target.value)}
                    placeholder="votre_pseudo_letterboxd"
                    className="w-full bg-[#14181C] border border-[#2C3440] focus:border-[#00E054] rounded-lg pl-7 pr-3 py-2.5 text-sm text-white placeholder-[#566370] focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-[11px] text-[#788694] leading-relaxed">
                Votre compte et vos notes sont sauvegardés automatiquement dans ce navigateur. Vous pourrez exporter une <strong className="text-[#D8E0E8]">Seed (KB1-...)</strong> depuis votre Profil pour les transférer ailleurs.
              </p>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#00E054] hover:bg-[#00c84b] text-[#14181C] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Créer mon compte
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmitSeed} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#9AB] mb-1.5">
                  Collez votre Seed (KB1-... ou CN1-...)
                </label>
                <textarea
                  rows={4}
                  value={seedInput}
                  onChange={(e) => setSeedInput(e.target.value)}
                  placeholder="KB1-eyJ1Ijoi..."
                  autoFocus
                  className="w-full bg-[#14181C] border border-[#2C3440] focus:border-[#40BCF4] rounded-lg p-3 text-xs font-mono text-white placeholder-[#566370] focus:outline-none resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#40BCF4] hover:bg-[#2eaee8] text-[#14181C] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Restaurer mon compte & mes notes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. COMPOSANT PRINCIPAL : App (Kmaradeboxd)
// ============================================================================
export default function App() {
  // --- Initialisation paresseuse depuis localStorage (ne jamais écraser au montage) ---
  const [storageSupported] = useState(() => isLocalStorageAvailable());
  const [initialSaved] = useState(() => readPersistedState());

  const [username, setUsername] = useState(() => initialSaved?.username || '');
  const [letterboxdUsername, setLetterboxdUsername] = useState(() => initialSaved?.letterboxdUsername || '');
  const [ratingsMap, setRatingsMap] = useState(() => initialSaved?.ratingsMap || {});
  const [skippedIds, setSkippedIds] = useState(() => initialSaved?.skippedIds || []);
  const [apiKeys, setApiKeys] = useState(() => initialSaved?.apiKeys || { tmdb: '', omdb: '' });
  const [customMoviesMap, setCustomMoviesMap] = useState(() => initialSaved?.customMoviesMap || {});

  // --- Navigation & Modales ---
  const [activeView, setActiveView] = useState('rate'); // 'rate' | 'profile'
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // --- État du Profil ---
  const [pseudoEdit, setPseudoEdit] = useState(() => initialSaved?.username || '');
  const [lbEdit, setLbEdit] = useState(() => initialSaved?.letterboxdUsername || '');
  const [profileSort, setProfileSort] = useState('date'); // 'date' | 'score' | 'alpha'
  const [seedLoadInput, setSeedLoadInput] = useState('');
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [copiedEnv, setCopiedEnv] = useState(false);
  const [copiedSeed, setCopiedSeed] = useState(false);

  // --- Film courant & Curseurs ---
  const [currentMovie, setCurrentMovie] = useState(() => {
    const rated = initialSaved?.ratingsMap || {};
    const firstUnrated = DEMO_CATALOG.find((m) => !rated[m.imdb_id]);
    return firstUnrated || DEMO_CATALOG[0];
  });
  const [scores, setScores] = useState(() => {
    const existing = initialSaved?.ratingsMap?.[DEMO_CATALOG[0].imdb_id];
    if (existing) {
      return {
        score_scenario: existing.score_scenario,
        score_realisation: existing.score_realisation,
        score_acting: existing.score_acting,
        score_visuel: existing.score_visuel,
        score_bande_son: existing.score_bande_son
      };
    }
    return { ...DEFAULT_SCORES };
  });
  const [historyCursor, setHistoryCursor] = useState(-1);

  // --- Note Letterboxd personnelle ---
  const [letterboxdUserScore, setLetterboxdUserScore] = useState(null);
  const [letterboxdLoading, setLetterboxdLoading] = useState(false);

  // --- Barre de recherche intelligente (FR / EN / IMDb + Autocomplétion) ---
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [tmdbSearchResults, setTmdbSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [movieLoading, setMovieLoading] = useState(false);

  const searchContainerRef = useRef(null);
  const searchInputRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  // Notification discrète
  const showToast = useCallback((message, type = 'success') => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ message, type });
    toastTimeoutRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  // ============================================================================
  // 5. PERSISTANCE AUTOMATIQUE DANS LOCALSTORAGE
  // ============================================================================
  useEffect(() => {
    if (!storageSupported) return;
    try {
      const payload = {
        username,
        letterboxdUsername,
        ratingsMap,
        skippedIds,
        apiKeys,
        customMoviesMap
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota or sandbox errors
    }
  }, [storageSupported, username, letterboxdUsername, ratingsMap, skippedIds, apiKeys, customMoviesMap]);

  // Synchroniser les curseurs quand le film courant change
  useEffect(() => {
    if (!currentMovie) return;
    const existing = ratingsMap[currentMovie.imdb_id];
    if (existing) {
      setScores({
        score_scenario: existing.score_scenario,
        score_realisation: existing.score_realisation,
        score_acting: existing.score_acting,
        score_visuel: existing.score_visuel,
        score_bande_son: existing.score_bande_son
      });
    } else {
      setScores({ ...DEFAULT_SCORES });
    }
  }, [currentMovie?.imdb_id]);

  // Note Letterboxd personnelle
  useEffect(() => {
    if (!letterboxdUsername.trim() || !currentMovie) {
      setLetterboxdUserScore(null);
      return;
    }
    let cancelled = false;
    setLetterboxdLoading(true);
    const timer = setTimeout(() => {
      if (!cancelled) {
        const sim = SIMULATED_LETTERBOXD_RATINGS[currentMovie.imdb_id];
        setLetterboxdUserScore(typeof sim === 'number' ? sim : null);
        setLetterboxdLoading(false);
      }
    }, 180);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [letterboxdUsername, currentMovie?.imdb_id]);

  // ============================================================================
  // 6. RECHERCHE INTELLIGENTE AVEC AUTOCOMPLÉTION (FR / EN / IMDb / TMDB)
  // ============================================================================

  // Fermer le dropdown au clic extérieur
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Recherche TMDB live (debounce 300ms) si clé API renseignée
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q || q.length < 2 || !apiKeys.tmdb || /^tt\d{7,8}$/i.test(q) || q.includes('imdb.com')) {
      setTmdbSearchResults([]);
      setSearchLoading(false);
      return;
    }

    let cancelled = false;
    setSearchLoading(true);

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${encodeURIComponent(
            apiKeys.tmdb
          )}&language=fr-FR&query=${encodeURIComponent(q)}&include_adult=false`
        );
        const data = await res.json();
        if (!cancelled && Array.isArray(data?.results)) {
          const mapped = data.results.slice(0, 8).map((item) => ({
            isTmdbResult: true,
            tmdb_id: item.id,
            imdb_id: `tmdb_${item.id}`,
            title_fr: item.title || item.original_title,
            original_title: item.original_title || item.title,
            year: item.release_date ? Number(item.release_date.slice(0, 4)) : '',
            poster_path: item.poster_path ? `https://image.tmdb.org/t/p/w185${item.poster_path}` : '',
            directors: []
          }));
          setTmdbSearchResults(mapped);
        }
      } catch {
        if (!cancelled) setTmdbSearchResults([]);
      } finally {
        if (!cancelled) setSearchLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, apiKeys.tmdb]);

  // Fusion des résultats locaux (insensible à la casse/accents) + TMDB sans doublons
  const searchSuggestions = useMemo(() => {
    const q = normalizeText(searchQuery);
    if (!q) return [];

    // Extraire un éventuel ID IMDb d'une URL collée
    const imdbMatch = searchQuery.trim().match(/tt\d{7,8}/i);
    const imdbToken = imdbMatch ? imdbMatch[0].toLowerCase() : null;

    // Catalogue local + films custom déjà chargés
    const allLocal = [...DEMO_CATALOG, ...Object.values(customMoviesMap)];
    const seenIds = new Set();
    const localMatches = [];

    for (const movie of allLocal) {
      if (seenIds.has(movie.imdb_id)) continue;
      const matchFr = normalizeText(movie.title_fr).includes(q);
      const matchOrig = normalizeText(movie.original_title).includes(q);
      const matchImdb =
        movie.imdb_id.toLowerCase().includes(q) ||
        (imdbToken && movie.imdb_id.toLowerCase() === imdbToken);
      const matchDir = (movie.directors || []).some((d) => normalizeText(d).includes(q));

      if (matchFr || matchOrig || matchImdb || matchDir) {
        seenIds.add(movie.imdb_id);
        localMatches.push(movie);
      }
    }

    // Fusionner TMDB sans doublons (par tmdb_id ou titre + année)
    const localTmdbIds = new Set(localMatches.map((m) => m.tmdb_id).filter(Boolean));
    const merged = [...localMatches];

    for (const tm of tmdbSearchResults) {
      if (localTmdbIds.has(tm.tmdb_id)) continue;
      const dupTitle = merged.some(
        (m) =>
          normalizeText(m.title_fr) === normalizeText(tm.title_fr) &&
          String(m.year) === String(tm.year)
      );
      if (!dupTitle) {
        merged.push(tm);
      }
    }

    return merged.slice(0, 8);
  }, [searchQuery, customMoviesMap, tmdbSearchResults]);

  // Réinitialiser l'index surligné quand la liste change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchSuggestions.length, searchQuery]);

  /** Charge la fiche complète d'un film TMDB (FR, casting, réalisateur, bande-annonce, OMDb) */
  const fetchFullTmdbMovie = useCallback(
    async (tmdbId, fallbackImdbId = null) => {
      if (!apiKeys.tmdb) return null;
      const detailsRes = await fetch(
        `https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${encodeURIComponent(
          apiKeys.tmdb
        )}&language=fr-FR&append_to_response=credits,videos`
      );
      const details = await detailsRes.json();
      const imdbId = details.imdb_id || fallbackImdbId || `tmdb_${details.id}`;

      let imdbRating = details.vote_average ? details.vote_average.toFixed(1) : 'N/A';
      let rtRating = 'N/A';

      if (apiKeys.omdb && details.imdb_id) {
        try {
          const omdbRes = await fetch(
            `https://www.omdbapi.com/?i=${details.imdb_id}&apikey=${encodeURIComponent(apiKeys.omdb)}`
          );
          const omdbData = await omdbRes.json();
          if (omdbData.imdbRating && omdbData.imdbRating !== 'N/A') {
            imdbRating = omdbData.imdbRating;
          }
          const rtObj = omdbData.Ratings?.find((r) => r.Source === 'Rotten Tomatoes');
          if (rtObj?.Value) rtRating = rtObj.Value;
        } catch {
          // OMDb optionnel
        }
      }

      const directors = (details.credits?.crew || [])
        .filter((c) => c.job === 'Director')
        .map((c) => c.name);
      const cast = (details.credits?.cast || []).slice(0, 6).map((a) => a.name);
      const trailer =
        (details.videos?.results || []).find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
        (details.videos?.results || []).find((v) => v.site === 'YouTube');

      return {
        imdb_id: imdbId,
        tmdb_id: details.id,
        title_fr: details.title || details.original_title,
        original_title: details.original_title || details.title,
        year: details.release_date ? Number(details.release_date.slice(0, 4)) : '',
        genres: (details.genres || []).map((g) => g.name),
        directors: directors.length ? directors : ['Inconnu'],
        synopsis: details.overview || 'Aucun synopsis en français disponible pour ce film.',
        cast,
        poster_path: details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : '',
        imdb_rating: imdbRating,
        rt_rating: rtRating,
        letterboxd_rating: details.vote_average ? (details.vote_average / 2).toFixed(1) : 'N/A',
        youtube_trailer_id: trailer?.key || '',
        accent_color: '#00E054'
      };
    },
    [apiKeys.tmdb, apiKeys.omdb]
  );

  /** Sélection d'une proposition dans le menu déroulant */
  const handleSelectSuggestion = useCallback(
    async (suggestion) => {
      setIsSearchOpen(false);
      setSearchQuery('');

      if (suggestion.isTmdbResult && apiKeys.tmdb) {
        setMovieLoading(true);
        try {
          const fullMovie = await fetchFullTmdbMovie(suggestion.tmdb_id);
          if (fullMovie) {
            setCustomMoviesMap((prev) => ({ ...prev, [fullMovie.imdb_id]: fullMovie }));
            setCurrentMovie(fullMovie);
            setHistoryCursor(-1);
            setActiveView('rate');
            showToast(`Fiche chargée : ${fullMovie.title_fr}`);
          }
        } catch {
          showToast('Impossible de charger les détails TMDB.', 'error');
        } finally {
          setMovieLoading(false);
        }
        return;
      }

      setCurrentMovie(suggestion);
      setHistoryCursor(-1);
      setActiveView('rate');
      showToast(`Fiche chargée : ${suggestion.title_fr}`);
    },
    [apiKeys.tmdb, fetchFullTmdbMovie, showToast]
  );

  /** Chargement direct par lien/ID IMDb collé (Entrée) */
  const loadMovieByImdbId = useCallback(
    async (rawInput) => {
      const match = rawInput.trim().match(/tt\d{7,8}/i);
      if (!match) return false;
      const imdbId = match[0].toLowerCase();

      const localFound =
        DEMO_CATALOG.find((m) => m.imdb_id.toLowerCase() === imdbId) || customMoviesMap[imdbId];
      if (localFound && !apiKeys.tmdb) {
        handleSelectSuggestion(localFound);
        return true;
      }

      if (apiKeys.tmdb) {
        setMovieLoading(true);
        setIsSearchOpen(false);
        setSearchQuery('');
        try {
          const findRes = await fetch(
            `https://api.themoviedb.org/3/find/${imdbId}?api_key=${encodeURIComponent(
              apiKeys.tmdb
            )}&language=fr-FR&external_source=imdb_id`
          );
          const findData = await findRes.json();
          const tmdbMovie = findData?.movie_results?.[0];
          if (!tmdbMovie) throw new Error('Film introuvable sur TMDB avec cet ID IMDb.');

          const fullMovie = await fetchFullTmdbMovie(tmdbMovie.id, imdbId);
          if (fullMovie) {
            setCustomMoviesMap((prev) => ({ ...prev, [fullMovie.imdb_id]: fullMovie }));
            setCurrentMovie(fullMovie);
            setHistoryCursor(-1);
            setActiveView('rate');
            showToast(`Fiche Live chargée : ${fullMovie.title_fr}`);
          }
        } catch (err) {
          showToast(err.message || 'Impossible de charger cette fiche IMDb.', 'error');
        } finally {
          setMovieLoading(false);
        }
        return true;
      }

      showToast(
        `ID ${imdbId} absent du catalogue local. Ajoutez une clé TMDB dans votre Profil pour charger n'importe quel film.`,
        'info'
      );
      return true;
    },
    [apiKeys.tmdb, customMoviesMap, fetchFullTmdbMovie, handleSelectSuggestion, showToast]
  );

  /** Gestion clavier de la barre de recherche */
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      searchInputRef.current?.blur();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isSearchOpen) setIsSearchOpen(true);
      setHighlightedIndex((prev) =>
        searchSuggestions.length > 0 ? (prev + 1) % searchSuggestions.length : 0
      );
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isSearchOpen) setIsSearchOpen(true);
      setHighlightedIndex((prev) =>
        searchSuggestions.length > 0
          ? (prev - 1 + searchSuggestions.length) % searchSuggestions.length
          : 0
      );
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (searchSuggestions.length > 0 && isSearchOpen) {
        handleSelectSuggestion(searchSuggestions[highlightedIndex] || searchSuggestions[0]);
      } else if (/tt\d{7,8}/i.test(searchQuery)) {
        loadMovieByImdbId(searchQuery);
      } else if (searchSuggestions.length > 0) {
        handleSelectSuggestion(searchSuggestions[0]);
      }
    }
  };

  // ============================================================================
  // 7. LOGIQUE DE NOTATION, NAVIGATION & COMPTE / SEED
  // ============================================================================

  const chronologicalRatings = useMemo(() => {
    return Object.values(ratingsMap).sort((a, b) => (a.rated_at || 0) - (b.rated_at || 0));
  }, [ratingsMap]);

  const currentAverage = useMemo(() => {
    const sum =
      scores.score_scenario +
      scores.score_realisation +
      scores.score_acting +
      scores.score_visuel +
      scores.score_bande_son;
    return Number((sum / 5).toFixed(1));
  }, [scores]);

  const saveRating = useCallback(
    (movie, scoresToSave, silent = false) => {
      const avg = Number(
        (
          (scoresToSave.score_scenario +
            scoresToSave.score_realisation +
            scoresToSave.score_acting +
            scoresToSave.score_visuel +
            scoresToSave.score_bande_son) /
          5
        ).toFixed(1)
      );

      const existing = ratingsMap[movie.imdb_id];
      const now = Date.now();

      const record = {
        imdb_id: movie.imdb_id,
        tmdb_id: movie.tmdb_id || null,
        movie_title_fr: movie.title_fr,
        poster_path: movie.poster_path || '',
        year: movie.year || '',
        genres: movie.genres || [],
        directors: movie.directors || [],
        cast: movie.cast || [],
        score_scenario: scoresToSave.score_scenario,
        score_realisation: scoresToSave.score_realisation,
        score_acting: scoresToSave.score_acting,
        score_visuel: scoresToSave.score_visuel,
        score_bande_son: scoresToSave.score_bande_son,
        average_score: avg,
        rated_at: existing?.rated_at || now,
        updated_at: now
      };

      setRatingsMap((prev) => ({
        ...prev,
        [movie.imdb_id]: record
      }));
      setSkippedIds((prev) => prev.filter((id) => id !== movie.imdb_id));

      if (!silent) {
        showToast(`Note enregistrée : ${avg.toFixed(1)}/10 pour « ${movie.title_fr} »`);
      }
    },
    [ratingsMap, showToast]
  );

  const handleScoreChange = (key, value) => {
    const numVal = parseFloat(value);
    const nextScores = { ...scores, [key]: numVal };
    setScores(nextScores);

    // Sauvegarde instantanée si le film est déjà noté
    if (ratingsMap[currentMovie.imdb_id]) {
      saveRating(currentMovie, nextScores, true);
    }
  };

  /** Sélectionne le prochain film aléatoire non noté et non passé */
  const pickNextRandomMovie = useCallback(
    (extraExcludedId = null) => {
      const excluded = new Set([...Object.keys(ratingsMap), ...skippedIds]);
      if (currentMovie?.imdb_id) excluded.add(currentMovie.imdb_id);
      if (extraExcludedId) excluded.add(extraExcludedId);

      const pool = DEMO_CATALOG.filter((m) => !excluded.has(m.imdb_id));
      if (pool.length > 0) {
        return pool[Math.floor(Math.random() * pool.length)];
      }
      // Si tout a été vu/passé, piocher parmi les films non notés
      const unrated = DEMO_CATALOG.filter(
        (m) => !ratingsMap[m.imdb_id] && m.imdb_id !== currentMovie?.imdb_id
      );
      if (unrated.length > 0) {
        return unrated[Math.floor(Math.random() * unrated.length)];
      }
      const others = DEMO_CATALOG.filter((m) => m.imdb_id !== currentMovie?.imdb_id);
      return others[Math.floor(Math.random() * others.length)] || DEMO_CATALOG[0];
    },
    [ratingsMap, skippedIds, currentMovie?.imdb_id]
  );

  const handleSaveAndNext = () => {
    saveRating(currentMovie, scores, false);

    if (historyCursor !== -1 && historyCursor < chronologicalRatings.length - 1) {
      const nextIndex = historyCursor + 1;
      const nextRecord = chronologicalRatings[nextIndex];
      const found =
        DEMO_CATALOG.find((m) => m.imdb_id === nextRecord.imdb_id) ||
        customMoviesMap[nextRecord.imdb_id];
      if (found) {
        setCurrentMovie(found);
        setHistoryCursor(nextIndex);
        return;
      }
    }

    const nextMovie = pickNextRandomMovie(currentMovie.imdb_id);
    setCurrentMovie(nextMovie);
    setHistoryCursor(-1);
  };

  /** Bouton « Pas vu » : passe le film sans le noter */
  const handleNotSeen = () => {
    setSkippedIds((prev) =>
      prev.includes(currentMovie.imdb_id) ? prev : [...prev, currentMovie.imdb_id]
    );
    const nextMovie = pickNextRandomMovie(currentMovie.imdb_id);
    setCurrentMovie(nextMovie);
    setHistoryCursor(-1);
    showToast(`« ${currentMovie.title_fr} » passé sans notation.`, 'info');
  };

  /** Bouton « Précédent » : revient au film précédent déjà noté */
  const handlePrevious = () => {
    if (chronologicalRatings.length === 0) {
      showToast('Aucun film précédemment noté.', 'info');
      return;
    }

    let targetIndex;
    if (historyCursor === -1) {
      targetIndex = chronologicalRatings.length - 1;
    } else if (historyCursor > 0) {
      targetIndex = historyCursor - 1;
    } else {
      showToast('Vous êtes au premier film de votre historique.', 'info');
      return;
    }

    const targetRecord = chronologicalRatings[targetIndex];
    const found =
      DEMO_CATALOG.find((m) => m.imdb_id === targetRecord.imdb_id) ||
      customMoviesMap[targetRecord.imdb_id] || {
        imdb_id: targetRecord.imdb_id,
        tmdb_id: targetRecord.tmdb_id,
        title_fr: targetRecord.movie_title_fr,
        original_title: targetRecord.movie_title_fr,
        year: targetRecord.year || '',
        genres: targetRecord.genres || [],
        directors: targetRecord.directors || [],
        synopsis: 'Fiche chargée depuis votre historique de notations.',
        cast: targetRecord.cast || [],
        poster_path: targetRecord.poster_path,
        imdb_rating: '—',
        rt_rating: '—',
        letterboxd_rating: '—',
        youtube_trailer_id: ''
      };

    setCurrentMovie(found);
    setHistoryCursor(targetIndex);
  };

  // --- Compte Pseudo & Seed KB1-... ---
  const handleCreateAccount = (pseudo, lb) => {
    setUsername(pseudo);
    setPseudoEdit(pseudo);
    if (lb) {
      setLetterboxdUsername(lb);
      setLbEdit(lb);
    }
    showToast(`Bienvenue sur Kmaradeboxd, ${pseudo} !`);
  };

  const handleExportSeed = () => {
    const compactRatings = Object.values(ratingsMap).map((r) => [
      r.imdb_id,
      r.score_scenario,
      r.score_realisation,
      r.score_acting,
      r.score_visuel,
      r.score_bande_son,
      r.rated_at || Date.now(),
      r.movie_title_fr,
      r.poster_path || ''
    ]);
    const seed = encodeSeed({
      u: username || 'Cinéphile',
      lb: letterboxdUsername || '',
      r: compactRatings
    });
    try {
      navigator.clipboard.writeText(seed);
      setCopiedSeed(true);
      setTimeout(() => setCopiedSeed(false), 2500);
      showToast('Seed KB1 copiée dans le presse-papiers !');
    } catch {
      setSeedLoadInput(seed);
      showToast('Seed générée dans le champ ci-dessous (copiez-la).', 'info');
    }
  };

  const handleImportSeed = (seedString) => {
    const data = decodeSeed(seedString);
    const restoredMap = {};

    if (Array.isArray(data.r)) {
      for (const item of data.r) {
        const [imdbId, s1, s2, s3, s4, s5, ratedAt, titleFr, posterPath] = item;
        const catalogMovie = DEMO_CATALOG.find((m) => m.imdb_id === imdbId);
        const avg = Number(((s1 + s2 + s3 + s4 + s5) / 5).toFixed(1));
        restoredMap[imdbId] = {
          imdb_id: imdbId,
          tmdb_id: catalogMovie?.tmdb_id || null,
          movie_title_fr: catalogMovie?.title_fr || titleFr || imdbId,
          poster_path: catalogMovie?.poster_path || posterPath || '',
          year: catalogMovie?.year || '',
          genres: catalogMovie?.genres || [],
          directors: catalogMovie?.directors || [],
          cast: catalogMovie?.cast || [],
          score_scenario: s1,
          score_realisation: s2,
          score_acting: s3,
          score_visuel: s4,
          score_bande_son: s5,
          average_score: avg,
          rated_at: ratedAt || Date.now(),
          updated_at: Date.now()
        };
      }
    }

    setUsername(data.u);
    setPseudoEdit(data.u);
    setLetterboxdUsername(data.lb || '');
    setLbEdit(data.lb || '');
    setRatingsMap(restoredMap);
    showToast(`Compte « ${data.u} » restauré (${Object.keys(restoredMap).length} films).`);
  };

  const handleUpdateProfileSettings = (e) => {
    e.preventDefault();
    const cleanedPseudo = pseudoEdit.trim();
    const cleanedLb = lbEdit.trim().replace(/^@/, '');
    if (cleanedPseudo) setUsername(cleanedPseudo);
    setLetterboxdUsername(cleanedLb);
    showToast('Profil mis à jour.');
  };

  const handleResetAccount = () => {
    setUsername('');
    setPseudoEdit('');
    setLetterboxdUsername('');
    setLbEdit('');
    setRatingsMap({});
    setSkippedIds([]);
    setActiveView('rate');
    showToast('Session réinitialisée.', 'info');
  };

  const handleOpenFromProfile = (record) => {
    const found =
      DEMO_CATALOG.find((m) => m.imdb_id === record.imdb_id) ||
      customMoviesMap[record.imdb_id] || {
        imdb_id: record.imdb_id,
        tmdb_id: record.tmdb_id,
        title_fr: record.movie_title_fr,
        original_title: record.movie_title_fr,
        year: record.year || '',
        genres: record.genres || [],
        directors: record.directors || [],
        synopsis: 'Film chargé depuis votre profil.',
        cast: record.cast || [],
        poster_path: record.poster_path,
        imdb_rating: '—',
        rt_rating: '—',
        letterboxd_rating: '—',
        youtube_trailer_id: ''
      };
    const idx = chronologicalRatings.findIndex((r) => r.imdb_id === record.imdb_id);
    setCurrentMovie(found);
    setHistoryCursor(idx);
    setActiveView('rate');
  };

  // ============================================================================
  // 8. INFOGRAPHIE PROFIL FAÇON LETTERBOXD
  // ============================================================================
  const profileStats = useMemo(() => {
    const list = Object.values(ratingsMap);
    if (list.length === 0) return null;

    // Histogramme par note arrondie à l'entier (0 à 10)
    const buckets = Array.from({ length: 11 }, (_, score) => ({ score, count: 0 }));
    const genreAcc = {};
    const actorAcc = {};
    const directorAcc = {};
    const decadeAcc = {};

    let totalAvg = 0;

    for (const rec of list) {
      totalAvg += rec.average_score;
      const bucketIdx = Math.min(10, Math.max(0, Math.round(rec.average_score)));
      buckets[bucketIdx].count += 1;

      const meta = DEMO_CATALOG.find((m) => m.imdb_id === rec.imdb_id) || customMoviesMap[rec.imdb_id] || rec;

      for (const g of meta.genres || []) {
        if (!genreAcc[g]) genreAcc[g] = { sum: 0, count: 0 };
        genreAcc[g].sum += rec.average_score;
        genreAcc[g].count += 1;
      }
      for (const a of meta.cast || []) {
        if (!actorAcc[a]) actorAcc[a] = { sum: 0, count: 0 };
        actorAcc[a].sum += rec.average_score;
        actorAcc[a].count += 1;
      }
      for (const d of meta.directors || []) {
        if (!directorAcc[d]) directorAcc[d] = { sum: 0, count: 0 };
        directorAcc[d].sum += rec.average_score;
        directorAcc[d].count += 1;
      }
      const dec = formatDecade(meta.year);
      if (dec) {
        if (!decadeAcc[dec]) decadeAcc[dec] = { sum: 0, count: 0 };
        decadeAcc[dec].sum += rec.average_score;
        decadeAcc[dec].count += 1;
      }
    }

    const rankEntries = (acc, asc = false) => {
      const arr = Object.entries(acc).map(([name, v]) => ({
        name,
        avg: v.sum / v.count,
        count: v.count
      }));
      arr.sort((a, b) => (asc ? a.avg - b.avg || b.count - a.count : b.avg - a.avg || b.count - a.count));
      return arr[0] || null;
    };

    const maxBucketCount = Math.max(1, ...buckets.map((b) => b.count));

    return {
      totalCount: list.length,
      globalAvg: totalAvg / list.length,
      buckets,
      maxBucketCount,
      bestGenre: rankEntries(genreAcc, false),
      worstGenre: Object.keys(genreAcc).length > 1 ? rankEntries(genreAcc, true) : null,
      bestActor: rankEntries(actorAcc, false),
      bestDirector: rankEntries(directorAcc, false),
      favoriteDecade: rankEntries(decadeAcc, false)
    };
  }, [ratingsMap, customMoviesMap]);

  const sortedProfileRatings = useMemo(() => {
    const list = Object.values(ratingsMap);
    if (profileSort === 'score') return [...list].sort((a, b) => b.average_score - a.average_score);
    if (profileSort === 'alpha') {
      return [...list].sort((a, b) => a.movie_title_fr.localeCompare(b.movie_title_fr, 'fr'));
    }
    return [...list].sort((a, b) => (b.updated_at || b.rated_at || 0) - (a.updated_at || a.rated_at || 0));
  }, [ratingsMap, profileSort]);

  const handleCopyEnv = () => {
    try {
      navigator.clipboard.writeText(ENV_EXAMPLE_TEXT);
      setCopiedEnv(true);
      setTimeout(() => setCopiedEnv(false), 2000);
    } catch {
      showToast('Copiez le contenu manuellement.', 'info');
    }
  };

  // ============================================================================
  // 9. RENDU DE L'INTERFACE
  // ============================================================================
  return (
    <div className="min-h-screen w-full bg-[#14181C] text-[#D8E0E8] font-sans antialiased selection:bg-[#00E054]/30 selection:text-white flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,500;0,600;0,700;1,400&display=swap');
        html, body, #root { margin: 0; padding: 0; background-color: #14181C; min-height: 100%; }
        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        .font-serif { font-family: 'Lora', Georgia, serif; }

        input[type="range"].kb-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 9999px;
          outline: none;
          cursor: pointer;
        }
        input[type="range"].kb-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          background: #F4F7FA;
          border: 2px solid #00E054;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
          transition: transform 0.12s ease;
        }
        input[type="range"].kb-slider::-webkit-slider-thumb:hover {
          transform: scale(1.16);
          background: #FFFFFF;
        }
        input[type="range"].kb-slider::-moz-range-thumb {
          width: 17px;
          height: 17px;
          border-radius: 50%;
          background: #F4F7FA;
          border: 2px solid #00E054;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(3px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.18s ease-out forwards; }
      `}</style>

      {/* Bandeau discret si l'iframe bloque localStorage */}
      {!storageSupported && (
        <div className="bg-[#FF8000]/15 border-b border-[#FF8000]/30 px-4 py-1.5 text-center text-[11px] text-[#FFB366] flex items-center justify-center gap-2">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>
            Stockage local bloqué par cet environnement : utilisez <strong>Exporter la Seed</strong> dans votre Profil pour conserver vos notes.
          </span>
        </div>
      )}

      {/* ====================================================================
          HEADER GLOBAL AVEC BARRE DE RECHERCHE INTELLIGENTE (FR / EN / IMDb)
      ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[#2C3440]/80 bg-[#14181C]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Gauche : Logo Kmaradeboxd + Recherche intelligente */}
          <div className="flex items-center gap-4 sm:gap-6 min-w-0 flex-1">
            <button
              onClick={() => setActiveView('rate')}
              className="flex items-center gap-2 group shrink-0 focus:outline-none"
              title="Retour à la notation"
            >
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF8000] transition-transform group-hover:scale-110" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#00E054] transition-transform group-hover:scale-110 delay-75" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#40BCF4] transition-transform group-hover:scale-110 delay-150" />
              </div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                Kmarade<span className="text-[#9AB] font-medium">boxd</span>
              </span>
            </button>

            {/* Barre de recherche avec autocomplétion */}
            <div ref={searchContainerRef} className="relative flex-1 max-w-md">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-[#678] absolute left-3 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onFocus={() => {
                    if (searchQuery.trim().length > 0) setIsSearchOpen(true);
                  }}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(e.target.value.trim().length > 0);
                  }}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Rechercher un film (FR, EN, réalisateur ou ID IMDb)..."
                  className="w-full bg-[#1C2228] hover:bg-[#222931] focus:bg-[#222931] text-xs text-[#E0E6EC] placeholder-[#678] pl-8 pr-8 py-2 rounded-full border border-[#2C3440] focus:border-[#40BCF4]/70 focus:outline-none transition-colors"
                  aria-label="Rechercher un film en français, en anglais ou par ID IMDb"
                  aria-expanded={isSearchOpen}
                  aria-autocomplete="list"
                />
                {movieLoading || searchLoading ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#40BCF4] animate-spin absolute right-3" />
                ) : (
                  searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setIsSearchOpen(false);
                        searchInputRef.current?.focus();
                      }}
                      className="absolute right-2.5 p-0.5 text-[#8996A3] hover:text-white"
                      aria-label="Effacer la recherche"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )
                )}
              </div>

              {/* Menu déroulant des propositions */}
              {isSearchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-[#1C2228] border border-[#2C3440] shadow-2xl overflow-hidden z-50 animate-fadeIn">
                  {searchSuggestions.length > 0 ? (
                    <ul role="listbox" className="max-h-80 overflow-y-auto divide-y divide-[#2C3440]/60">
                      {searchSuggestions.map((item, idx) => {
                        const rated = ratingsMap[item.imdb_id];
                        const isHighlighted = idx === highlightedIndex;
                        const showOriginal =
                          item.original_title &&
                          normalizeText(item.original_title) !== normalizeText(item.title_fr);

                        return (
                          <li key={`${item.imdb_id}-${item.tmdb_id || idx}`} role="option" aria-selected={isHighlighted}>
                            <button
                              type="button"
                              onMouseEnter={() => setHighlightedIndex(idx)}
                              onClick={() => handleSelectSuggestion(item)}
                              className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-colors ${
                                isHighlighted ? 'bg-[#2C3440]/90' : 'hover:bg-[#222931]'
                              }`}
                            >
                              <div className="w-8 shrink-0">
                                <MoviePoster
                                  src={item.poster_path}
                                  title={item.title_fr}
                                  compact
                                  className="rounded-sm"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-baseline gap-1.5">
                                  <span className="text-xs font-semibold text-white truncate">
                                    {item.title_fr}
                                  </span>
                                  {item.year && (
                                    <span className="text-[11px] text-[#8996A3] shrink-0">
                                      ({item.year})
                                    </span>
                                  )}
                                </div>
                                {showOriginal && (
                                  <p className="text-[11px] italic text-[#8996A3] truncate">
                                    {item.original_title}
                                  </p>
                                )}
                                {item.isTmdbResult && (
                                  <span className="inline-block mt-0.5 text-[9px] uppercase tracking-wider text-[#40BCF4]">
                                    TMDB Live
                                  </span>
                                )}
                              </div>
                              {rated && (
                                <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#00E054]/15 border border-[#00E054]/40 text-[11px] font-bold tabular-nums text-[#00E054]">
                                  {rated.average_score.toFixed(1)}/10
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : /tt\d{7,8}/i.test(searchQuery) ? (
                    <button
                      type="button"
                      onClick={() => loadMovieByImdbId(searchQuery)}
                      className="w-full px-4 py-3 text-left text-xs text-[#40BCF4] hover:bg-[#222931] flex items-center gap-2"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>Charger la fiche IMDb « {searchQuery.match(/tt\d{7,8}/i)[0]} »</span>
                    </button>
                  ) : (
                    <div className="px-4 py-3 text-xs text-[#8996A3]">
                      Aucun film trouvé dans le catalogue local.
                      {!apiKeys.tmdb && (
                        <span className="block text-[11px] text-[#678] mt-0.5">
                          Astuce : ajoutez une clé TMDB dans votre Profil pour rechercher tous les films.
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Droite : Compte Pseudo / Profil */}
          <div className="flex items-center gap-2 shrink-0">
            {username ? (
              <button
                onClick={() => setActiveView(activeView === 'profile' ? 'rate' : 'profile')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
                  activeView === 'profile'
                    ? 'bg-[#2C3440] border-[#00E054]/60 text-white'
                    : 'bg-[#1C2228] border-[#2C3440] hover:border-white/20 text-[#D8E0E8]'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#00E054] to-[#40BCF4] flex items-center justify-center text-[10px] font-bold text-[#14181C]">
                  {username.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-medium max-w-[100px] truncate hidden sm:inline">
                  {username}
                </span>
                <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full bg-[#14181C] text-[#00E054]">
                  {Object.keys(ratingsMap).length}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setIsAccountModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1C2228] hover:bg-[#2C3440] border border-[#2C3440] hover:border-[#00E054]/50 text-xs font-medium text-white transition-all"
              >
                <User className="w-3.5 h-3.5 text-[#00E054]" />
                <span>Compte / Seed</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ====================================================================
          CONTENU PRINCIPAL
      ==================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-center">
        {activeView === 'rate' ? (
          /* ================================================================
             VUE 1 : NOTATION COMPACTE EN 3 ZONES (SANS SCROLL SUR DESKTOP)
          ================================================================ */
          <div className="animate-fadeIn grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* ZONE GAUCHE : FICHE DU FILM (5 colonnes) */}
            <section className="lg:col-span-5 bg-[#1C2228] border border-[#2C3440] rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Affiche portrait + bouton Bande-annonce */}
                <div className="w-36 sm:w-40 mx-auto sm:mx-0 shrink-0 flex flex-col">
                  <MoviePoster
                    src={currentMovie.poster_path}
                    title={currentMovie.title_fr}
                    year={currentMovie.year}
                    directors={currentMovie.directors}
                    accent={currentMovie.accent_color || '#00E054'}
                  />
                  <button
                    onClick={() => setIsTrailerOpen(true)}
                    className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#2C3440]/90 hover:bg-[#384352] border border-white/10 text-[11px] font-semibold tracking-wide uppercase text-white transition-all active:scale-[0.98]"
                  >
                    <Play className="w-3 h-3 text-[#00E054] fill-current" />
                    Bande-annonce
                  </button>
                </div>

                {/* Métadonnées du film */}
                <div className="flex-1 min-w-0 flex flex-col">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h1 className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
                        {currentMovie.title_fr}
                      </h1>
                      {currentMovie.year && (
                        <span className="text-sm font-light text-[#8996A3]">{currentMovie.year}</span>
                      )}
                    </div>
                    {currentMovie.original_title &&
                      normalizeText(currentMovie.original_title) !== normalizeText(currentMovie.title_fr) && (
                        <p className="mt-0.5 text-[11px] italic text-[#8996A3]">
                          {currentMovie.original_title}
                        </p>
                      )}
                  </div>

                  {currentMovie.directors?.length > 0 && (
                    <p className="mt-2 text-xs text-[#9AB]">
                      Par <span className="text-[#E6EDF3] font-medium">{currentMovie.directors.join(', ')}</span>
                    </p>
                  )}

                  {currentMovie.genres?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {currentMovie.genres.map((genre) => (
                        <span
                          key={genre}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#14181C] text-[#9AB] border border-[#2C3440]"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Notes externes compactes */}
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    <div className="rounded-lg bg-[#14181C] border border-[#2C3440] px-2 py-1.5 text-center">
                      <div className="text-[9px] uppercase tracking-wider text-[#8996A3] font-semibold">IMDb</div>
                      <div className="text-xs font-bold text-[#F5C518]">
                        {currentMovie.imdb_rating}
                        <span className="text-[9px] font-normal text-[#678]">/10</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#14181C] border border-[#2C3440] px-2 py-1.5 text-center">
                      <div className="text-[9px] uppercase tracking-wider text-[#8996A3] font-semibold">Rotten T.</div>
                      <div className="text-xs font-bold text-[#FF8000]">{currentMovie.rt_rating}</div>
                    </div>
                    <div className="rounded-lg bg-[#14181C] border border-[#2C3440] px-2 py-1.5 text-center">
                      <div className="text-[9px] uppercase tracking-wider text-[#8996A3] font-semibold">Letterboxd</div>
                      <div className="text-xs font-bold text-[#00E054]">
                        {currentMovie.letterboxd_rating}
                        <span className="text-[9px] font-normal text-[#678]">/5</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Synopsis + Casting */}
              <div className="mt-4 pt-3.5 border-t border-[#2C3440]/80 space-y-3">
                <div>
                  <h2 className="text-[10px] uppercase tracking-[0.14em] text-[#8996A3] font-semibold mb-1">
                    Synopsis
                  </h2>
                  <p className="text-xs text-[#C8D4E0] leading-relaxed line-clamp-4">
                    {currentMovie.synopsis}
                  </p>
                </div>

                {currentMovie.cast?.length > 0 && (
                  <div>
                    <h2 className="text-[10px] uppercase tracking-[0.14em] text-[#8996A3] font-semibold mb-1.5">
                      Casting principal
                    </h2>
                    <div className="flex flex-wrap gap-1">
                      {currentMovie.cast.slice(0, 6).map((actor) => (
                        <span
                          key={actor}
                          className="px-2 py-0.5 rounded bg-[#222931] text-[11px] text-[#D8E0E8]"
                        >
                          {actor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* ZONE CENTRALE : 5 CURSEURS DE NOTATION (4 colonnes) */}
            <section className="lg:col-span-4 bg-[#1C2228] border border-[#2C3440] rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#00E054]" />
                  <h2 className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#9AB]">
                    Évaluation détaillée
                  </h2>
                </div>
                {ratingsMap[currentMovie.imdb_id] && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#00E054] bg-[#00E054]/10 px-2 py-0.5 rounded-full">
                    <Check className="w-3 h-3" /> Noté
                  </span>
                )}
              </div>

              <div className="space-y-4 my-auto">
                {CRITERIA.map((criterion) => {
                  const val = scores[criterion.key];
                  const pct = (val / 10) * 100;
                  return (
                    <div key={criterion.key}>
                      <div className="flex items-baseline justify-between mb-1">
                        <div>
                          <label
                            htmlFor={criterion.key}
                            className="text-xs sm:text-sm font-medium text-white cursor-pointer"
                          >
                            {criterion.label}
                          </label>
                          <p className="text-[10px] text-[#788694]">{criterion.desc}</p>
                        </div>
                        <span className="text-sm font-bold tabular-nums text-white min-w-[2.9rem] text-right">
                          {val.toFixed(1)}
                          <span className="text-[10px] font-normal text-[#678]">/10</span>
                        </span>
                      </div>

                      <input
                        id={criterion.key}
                        type="range"
                        min="0"
                        max="10"
                        step="0.5"
                        value={val}
                        onChange={(e) => handleScoreChange(criterion.key, e.target.value)}
                        className="kb-slider w-full"
                        style={{
                          background: `linear-gradient(to right, #00E054 0%, #40BCF4 ${pct}%, #2C3440 ${pct}%, #2C3440 100%)`
                        }}
                      />
                      <div className="flex justify-between text-[9px] text-[#566370] mt-0.5 px-0.5 select-none">
                        <span>0</span>
                        <span>2.5</span>
                        <span>5</span>
                        <span>7.5</span>
                        <span>10</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ZONE DROITE : MOYENNE + LETTERBOXD + ACTIONS (3 colonnes) */}
            <section className="lg:col-span-3 bg-[#1C2228] border border-[#2C3440] rounded-xl p-4 sm:p-5 shadow-xl flex flex-col justify-between gap-4">
              {/* Moyenne globale */}
              <div className="p-4 rounded-xl bg-[#14181C] border border-[#00E054]/35 text-center shadow-inner">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#8996A3] font-semibold">
                  Moyenne globale
                </span>
                <div className="mt-1.5 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold tabular-nums text-[#00E054]">
                    {currentAverage.toFixed(1)}
                  </span>
                  <span className="text-sm font-medium text-[#8996A3]">/ 10</span>
                </div>
                <span className="block mt-1 text-[10px] text-[#678]">
                  Recalculée en direct
                </span>
              </div>

              {/* Encart Letterboxd personnel si pseudo renseigné */}
              {letterboxdUsername && (
                <div className="px-3.5 py-2.5 rounded-lg bg-[#14181C]/80 border border-[#2C3440] text-xs space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#9AB]">
                    <span className="flex items-center gap-0.5 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF8000]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00E054]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#40BCF4]" />
                    </span>
                    <span className="truncate">@{letterboxdUsername}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    {letterboxdLoading ? (
                      <Loader2 className="w-3.5 h-3.5 text-[#9AB] animate-spin" />
                    ) : letterboxdUserScore !== null ? (
                      <>
                        <LetterboxdStars rating={letterboxdUserScore} />
                        <span className="text-[11px] text-[#8996A3] tabular-nums">
                          {(letterboxdUserScore * 2).toFixed(1)}/10
                        </span>
                      </>
                    ) : (
                      <span className="text-[11px] text-[#678] italic">Non noté sur Letterboxd</span>
                    )}
                  </div>
                </div>
              )}

              {/* Boutons d'action directement accessibles sans scroller */}
              <div className="space-y-2.5 mt-auto">
                <button
                  onClick={handleSaveAndNext}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#00E054] hover:bg-[#00c84b] text-[#14181C] font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#00E054]/15 active:scale-[0.98]"
                >
                  <span>Enregistrer & suivant</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={handleNotSeen}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2C3440] hover:bg-[#384352] border border-white/10 text-xs font-semibold text-[#D8E0E8] transition-all active:scale-[0.98]"
                >
                  <EyeOff className="w-3.5 h-3.5 text-[#FF8000]" />
                  <span>Pas vu</span>
                </button>

                <button
                  onClick={handlePrevious}
                  disabled={chronologicalRatings.length === 0}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#14181C] hover:bg-[#222931] disabled:opacity-40 disabled:cursor-not-allowed border border-[#2C3440] text-xs font-medium text-[#9AB] hover:text-white transition-all"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Précédent</span>
                </button>

                <div className="pt-1 text-center text-[11px] text-[#678]">
                  {chronologicalRatings.length} film{chronologicalRatings.length > 1 ? 's' : ''} noté
                  {chronologicalRatings.length > 1 ? 's' : ''}
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* ================================================================
             VUE 2 : PAGE PROFIL + INFOGRAPHIE LETTERBOXD + SEED
          ================================================================ */
          <div className="animate-fadeIn space-y-6 py-2">
            {/* En-tête Profil */}
            <div className="bg-[#1C2228] border border-[#2C3440] rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00E054] to-[#40BCF4] flex items-center justify-center text-xl font-bold text-[#14181C]">
                  {(username || 'K').charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="font-serif text-2xl font-bold text-white">
                    {username || 'Cinéphile'}
                  </h1>
                  <p className="text-xs text-[#8996A3] mt-0.5">
                    {Object.keys(ratingsMap).length} film{Object.keys(ratingsMap).length > 1 ? 's' : ''} noté
                    {Object.keys(ratingsMap).length > 1 ? 's' : ''}
                    {profileStats && (
                      <>
                        {' '}• Moyenne générale :{' '}
                        <span className="text-[#00E054] font-semibold">
                          {profileStats.globalAvg.toFixed(1)}/10
                        </span>
                      </>
                    )}
                    {letterboxdUsername && (
                      <>
                        {' '}• Letterboxd : <span className="text-[#40BCF4]">@{letterboxdUsername}</span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveView('rate')}
                  className="px-4 py-2 rounded-lg bg-[#2C3440] hover:bg-[#384352] text-xs font-medium text-white transition-colors"
                >
                  Retour à la notation
                </button>
                <button
                  onClick={handleResetAccount}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#14181C] hover:bg-red-500/10 border border-[#2C3440] hover:border-red-500/40 text-xs font-medium text-[#9AB] hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Réinitialiser
                </button>
              </div>
            </div>

            {/* INFOGRAPHIE FAÇON LETTERBOXD */}
            {profileStats && (
              <section className="bg-[#1C2228] border border-[#2C3440] rounded-xl p-5 space-y-5">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#00E054]" />
                  <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#9AB]">
                    Infographie Cinéphile
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                  {/* Histogramme des notes */}
                  <div className="lg:col-span-6 bg-[#14181C] border border-[#2C3440] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] uppercase tracking-wider text-[#8996A3] font-semibold">
                        Répartition des notes (0 à 10)
                      </span>
                      <span className="text-[11px] text-[#678]">{profileStats.totalCount} films</span>
                    </div>
                    <div className="h-32 flex items-end justify-between gap-1.5 pt-4">
                      {profileStats.buckets.map((b) => {
                        const heightPct = b.count > 0 ? Math.max(12, (b.count / profileStats.maxBucketCount) * 100) : 4;
                        return (
                          <div key={b.score} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                            <span className="text-[10px] font-semibold tabular-nums text-[#D8E0E8]">
                              {b.count > 0 ? b.count : ''}
                            </span>
                            <div
                              className={`w-full rounded-t transition-all duration-300 ${
                                b.count > 0
                                  ? 'bg-gradient-to-t from-[#00E054] to-[#40BCF4]'
                                  : 'bg-[#2C3440]/50'
                              }`}
                              style={{ height: `${heightPct}%` }}
                              title={`${b.score}/10 : ${b.count} film(s)`}
                            />
                            <span className="text-[10px] text-[#678] tabular-nums">{b.score}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cartes statistiques clés */}
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {profileStats.bestGenre && (
                      <div className="bg-[#14181C] border border-[#2C3440] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#00E054] font-semibold">
                          <Trophy className="w-3.5 h-3.5" />
                          Genre préféré
                        </div>
                        <div className="mt-1 text-sm font-bold text-white truncate">
                          {profileStats.bestGenre.name}
                        </div>
                        <div className="text-[11px] text-[#8996A3]">
                          Moyenne : <span className="text-[#00E054] font-semibold">{profileStats.bestGenre.avg.toFixed(1)}/10</span> ({profileStats.bestGenre.count} film{profileStats.bestGenre.count > 1 ? 's' : ''})
                        </div>
                      </div>
                    )}

                    {profileStats.worstGenre && (
                      <div className="bg-[#14181C] border border-[#2C3440] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#FF8000] font-semibold">
                          <ThumbsDown className="w-3.5 h-3.5" />
                          Genre le moins aimé
                        </div>
                        <div className="mt-1 text-sm font-bold text-white truncate">
                          {profileStats.worstGenre.name}
                        </div>
                        <div className="text-[11px] text-[#8996A3]">
                          Moyenne : <span className="text-[#FF8000] font-semibold">{profileStats.worstGenre.avg.toFixed(1)}/10</span> ({profileStats.worstGenre.count} film{profileStats.worstGenre.count > 1 ? 's' : ''})
                        </div>
                      </div>
                    )}

                    {profileStats.bestActor && (
                      <div className="bg-[#14181C] border border-[#2C3440] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#40BCF4] font-semibold">
                          <Award className="w-3.5 h-3.5" />
                          Top Acteur / Actrice
                        </div>
                        <div className="mt-1 text-sm font-bold text-white truncate">
                          {profileStats.bestActor.name}
                        </div>
                        <div className="text-[11px] text-[#8996A3]">
                          Moyenne : <span className="text-[#40BCF4] font-semibold">{profileStats.bestActor.avg.toFixed(1)}/10</span>
                        </div>
                      </div>
                    )}

                    {profileStats.bestDirector && (
                      <div className="bg-[#14181C] border border-[#2C3440] rounded-xl p-3.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#00E054] font-semibold">
                          <Clapperboard className="w-3.5 h-3.5" />
                          Top Réalisateur
                        </div>
                        <div className="mt-1 text-sm font-bold text-white truncate">
                          {profileStats.bestDirector.name}
                        </div>
                        <div className="text-[11px] text-[#8996A3]">
                          Moyenne : <span className="text-[#00E054] font-semibold">{profileStats.bestDirector.avg.toFixed(1)}/10</span>
                        </div>
                      </div>
                    )}

                    {profileStats.favoriteDecade && (
                      <div className="sm:col-span-2 bg-[#14181C] border border-[#2C3440] rounded-xl p-3.5 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#FF8000] font-semibold">
                            <Calendar className="w-3.5 h-3.5" />
                            Décennie préférée
                          </div>
                          <div className="mt-0.5 text-sm font-bold text-white">
                            {profileStats.favoriteDecade.name}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-bold text-[#00E054] tabular-nums">
                            {profileStats.favoriteDecade.avg.toFixed(1)}/10
                          </span>
                          <span className="block text-[10px] text-[#8996A3]">
                            {profileStats.favoriteDecade.count} film{profileStats.favoriteDecade.count > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* Réglages du compte + Export / Import de Seed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Pseudo & Letterboxd */}
              <form
                onSubmit={handleUpdateProfileSettings}
                className="bg-[#1C2228] border border-[#2C3440] rounded-xl p-5 space-y-4"
              >
                <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#9AB]">
                  Identité & Letterboxd
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-[#8996A3] mb-1">Pseudo Kmaradeboxd</label>
                    <input
                      type="text"
                      value={pseudoEdit}
                      onChange={(e) => setPseudoEdit(e.target.value)}
                      placeholder="Votre pseudo"
                      className="w-full bg-[#14181C] border border-[#2C3440] focus:border-[#00E054] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#8996A3] mb-1">Pseudo Letterboxd</label>
                    <input
                      type="text"
                      value={lbEdit}
                      onChange={(e) => setLbEdit(e.target.value)}
                      placeholder="ex. pseudo_lb"
                      className="w-full bg-[#14181C] border border-[#2C3440] focus:border-[#00E054] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#00E054] hover:bg-[#00c84b] text-[#14181C] font-bold text-xs transition-colors"
                >
                  Enregistrer le profil
                </button>
              </form>

              {/* Seed portable KB1-... */}
              <div className="bg-[#1C2228] border border-[#2C3440] rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#9AB]">
                    Sauvegarde portable (Seed KB1)
                  </h2>
                  <button
                    onClick={handleExportSeed}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2C3440] hover:bg-[#384352] text-xs font-semibold text-[#00E054] transition-colors"
                  >
                    {copiedSeed ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                    {copiedSeed ? 'Seed copiée !' : 'Exporter la Seed'}
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={seedLoadInput}
                    onChange={(e) => setSeedLoadInput(e.target.value)}
                    placeholder="Coller une seed KB1-... ou CN1-..."
                    className="flex-1 bg-[#14181C] border border-[#2C3440] focus:border-[#40BCF4] rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-[#566370] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        handleImportSeed(seedLoadInput);
                        setSeedLoadInput('');
                      } catch (err) {
                        showToast(err.message || 'Seed invalide.', 'error');
                      }
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#40BCF4] hover:bg-[#2eaee8] text-[#14181C] font-bold text-xs transition-colors shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Charger
                  </button>
                </div>
                <p className="text-[11px] text-[#678]">
                  Transférez votre pseudo et toutes vos notations vers un autre navigateur en un clic.
                </p>
              </div>
            </div>

            {/* Grille des films notés */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#9AB]">
                  Films notés ({sortedProfileRatings.length})
                </h2>
                <div className="flex items-center gap-1 bg-[#1C2228] p-1 rounded-lg border border-[#2C3440] self-start">
                  {[
                    { id: 'date', label: 'Récents' },
                    { id: 'score', label: 'Meilleure note' },
                    { id: 'alpha', label: 'A–Z' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setProfileSort(tab.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                        profileSort === tab.id
                          ? 'bg-[#2C3440] text-white'
                          : 'text-[#8996A3] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {sortedProfileRatings.length === 0 ? (
                <div className="bg-[#1C2228] border border-dashed border-[#2C3440] rounded-xl p-10 text-center">
                  <Film className="w-9 h-9 text-[#45505C] mx-auto mb-2.5" />
                  <p className="text-sm text-[#9AB]">Vous n’avez pas encore noté de film.</p>
                  <button
                    onClick={() => setActiveView('rate')}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#00E054] text-[#14181C] font-bold text-xs hover:bg-[#00c84b]"
                  >
                    Noter mon premier film
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                  {sortedProfileRatings.map((record) => (
                    <button
                      key={record.imdb_id}
                      onClick={() => handleOpenFromProfile(record)}
                      className="group text-left focus:outline-none"
                      title={`Renoter ${record.movie_title_fr}`}
                    >
                      <div className="relative rounded-md overflow-hidden ring-1 ring-white/10 group-hover:ring-2 group-hover:ring-[#00E054] transition-all duration-200 group-hover:-translate-y-1">
                        <MoviePoster src={record.poster_path} title={record.movie_title_fr} compact />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between px-0.5">
                        <span className="text-xs font-bold tabular-nums text-[#00E054]">
                          {record.average_score.toFixed(1)}
                          <span className="text-[10px] font-normal text-[#678]">/10</span>
                        </span>
                        <span className="text-[11px] text-[#8996A3] truncate max-w-[65%] group-hover:text-white">
                          {record.movie_title_fr}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Configuration API avancée (TMDB / OMDb) */}
            <div className="bg-[#1C2228]/60 border border-[#2C3440] rounded-xl overflow-hidden">
              <button
                onClick={() => setShowApiConfig(!showApiConfig)}
                className="w-full px-5 py-3 flex items-center justify-between text-xs font-medium text-[#8996A3] hover:text-white transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5" />
                  Configuration API Live (TMDB / OMDb) & .env.example
                </span>
                {showApiConfig ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showApiConfig && (
                <div className="px-5 pb-5 pt-2 border-t border-[#2C3440] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#8996A3] mb-1">
                        Clé API TMDB (fr-FR & recherche live)
                      </label>
                      <input
                        type="password"
                        value={apiKeys.tmdb}
                        onChange={(e) => setApiKeys((p) => ({ ...p, tmdb: e.target.value }))}
                        placeholder="Active la recherche live sur tout TMDB"
                        className="w-full bg-[#14181C] border border-[#2C3440] rounded-lg px-3 py-2 text-xs text-white placeholder-[#566370] focus:border-[#40BCF4] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#8996A3] mb-1">
                        Clé API OMDb (Notes IMDb & Rotten Tomatoes)
                      </label>
                      <input
                        type="password"
                        value={apiKeys.omdb}
                        onChange={(e) => setApiKeys((p) => ({ ...p, omdb: e.target.value }))}
                        placeholder="Optionnel — enrichit les notes externes"
                        className="w-full bg-[#14181C] border border-[#2C3440] rounded-lg px-3 py-2 text-xs text-white placeholder-[#566370] focus:border-[#40BCF4] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] uppercase tracking-wider text-[#8996A3]">.env.example</span>
                      <button
                        onClick={handleCopyEnv}
                        className="flex items-center gap-1 text-[11px] text-[#40BCF4] hover:text-white"
                      >
                        {copiedEnv ? <Check className="w-3.5 h-3.5 text-[#00E054]" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedEnv ? 'Copié' : 'Copier'}
                      </button>
                    </div>
                    <pre className="p-3 rounded-lg bg-[#14181C] border border-[#2C3440] text-[11px] text-[#9AB] overflow-x-auto">
                      {ENV_EXAMPLE_TEXT}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modales */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        youtubeId={currentMovie.youtube_trailer_id}
        movieTitle={currentMovie.title_fr}
      />

      <AccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        onCreateAccount={handleCreateAccount}
        onImportSeed={handleImportSeed}
      />

      {/* Toast discret */}
      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-lg border shadow-2xl text-xs font-medium animate-fadeIn ${
            toast.type === 'error'
              ? 'bg-[#2A1B1E] border-red-500/40 text-red-200'
              : toast.type === 'info'
              ? 'bg-[#1C2228] border-[#40BCF4]/40 text-[#D8E0E8]'
              : 'bg-[#1C2228] border-[#00E054]/50 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 text-[#00E054] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}