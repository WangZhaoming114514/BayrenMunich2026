export type EraId =
  | 'gruenwalder'
  | 'olympia'
  | 'rebuild'
  | 'hollywood'
  | 'allianz'
  | 'new_era';

export type VenueType =
  | 'gruenwalder'
  | 'olympia'
  | 'allianz'
  | 'wembley'
  | 'campnou'
  | 'sansiro'
  | 'lisbon'
  | 'berlin_olympia'
  | 'locker_room'
  | 'saebener_snow'
  | 'marienplatz';

export type WeatherType =
  | 'golden_dusk'
  | 'night_floodlight'
  | 'rain'
  | 'snow'
  | 'confetti'
  | 'amber_nostalgia'
  | 'starry_memorial';

export type CameraMotion =
  | 'static_wide'
  | 'pan_right'
  | 'pan_left'
  | 'zoom_in'
  | 'follow_ball'
  | 'slow_drift';

export type ActorAction =
  | 'run'
  | 'dribble'
  | 'shoot'
  | 'volley'
  | 'header'
  | 'dive_save'
  | 'slide_knees'
  | 'lift_trophy'
  | 'sit_quiet'
  | 'tie_laces'
  | 'wave_hat'
  | 'hug'
  | 'walk_tunnel'
  | 'stand_watch'
  | 'coach_sideline'
  | 'chase_duck';

export type KitStyle =
  | 'classic_red'
  | 'red_blue_stripe'
  | 'white_red'
  | 'gold_trim'
  | 'keeper_yellow'
  | 'keeper_green'
  | 'suit'
  | 'opponent_blue'
  | 'opponent_yellow'
  | 'opponent_white';

export type SceneProp =
  | 'trophy_meisterschale'
  | 'trophy_ucl'
  | 'trophy_pokal'
  | 'trophy_uefa'
  | 'scoreboard_40'
  | 'scoreboard_41'
  | 'spotlight_5'
  | 'scarf_bench'
  | 'locker_31'
  | 'locker_7_10'
  | 'corner_flag'
  | 'megaphone'
  | 'bavaria_hat'
  | 'camera_flash';

export type AudioMood =
  | 'stadium_calm'
  | 'stadium_roar'
  | 'goal_fanfare'
  | 'tension'
  | 'piano_farewell';

export interface PixelActor {
  id: string;
  label?: string;
  number?: string;
  role: 'bayern' | 'opponent' | 'keeper' | 'coach' | 'duck';
  kitStyle: KitStyle;
  hairColor?: string;
  skinTone?: string;
  x: number;
  y: number;
  targetX?: number;
  targetY?: number;
  action: ActorAction;
  facing: 'left' | 'right';
}

export interface PixelBall {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  arcHeight?: number;
  delayRatio?: number;
}

export interface SceneShot {
  id: string;
  shotLabel: string;
  title: string;
  venue: VenueType;
  weather: WeatherType;
  camera: CameraMotion;
  durationMs: number;
  actors: PixelActor[];
  ball?: PixelBall;
  props?: SceneProp[];
  subtitle: string;
  historicalNote: string;
  scoreBanner?: string;
  audioMood: AudioMood;
}

export interface StoryChapter {
  id: string;
  category: 'season' | 'legend' | 'easter_egg';
  eraId?: EraId;
  yearLabel: string;
  title: string;
  subtitle: string;
  kicker: string;
  trophies?: string[];
  shots: SceneShot[];
  linkedEggId?: string;
  linkedLegendId?: string;
}

export interface EraInfo {
  id: EraId;
  indexLabel: string;
  title: string;
  span: string;
  subtitle: string;
  description: string;
  coverImage: string;
}

export interface SeasonRecord {
  id: string;
  season: string;
  eraId: EraId;
  bundesligaRank: string;
  coach: string;
  topScorer: string;
  trophies: string[];
  summary: string;
  isHighlight: boolean;
  chapterId: string;
}

export interface LegendProfile {
  id: string;
  name: string;
  germanName: string;
  number: string;
  years: string;
  eraId: EraId;
  role: string;
  honoursSummary: string;
  quote: string;
  chapterId: string;
  linkedEggId?: string;
  kitStyle: KitStyle;
  hairColor: string;
}

export interface EasterEggVignette {
  id: string;
  title: string;
  playerTag: string;
  yearContext: string;
  triggerHint: string;
  emotionalLine: string;
  chapterId: string;
}

export type ActiveTab = 'theater' | 'highlights' | 'chronicle' | 'legends' | 'eggs';
export type QueueMode = 'highlights' | 'legends' | 'eggs' | 'all_seasons';
