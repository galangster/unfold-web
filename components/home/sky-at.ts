type Light = {
  /** Height of the horizon, from the top of the window (0) to the bottom (1). Past 1 it is out of view. */
  horizon: number;
  /** The same on a phone, where the words sit under the picture instead of beside it. */
  narrow?: number;
  /** How far the sun stands above the horizon, in window heights. */
  sun: number;
  /** 0 is night, 1 is a paper-white morning. */
  day?: number;
  glow?: number;
  stars?: number;
};

/** What an element asks of the sky once its top passes the middle of the window. */
export const skyAt = ({ horizon, narrow = horizon, sun, day = 0, glow = 1, stars = 0 }: Light) => ({
  "data-sky": [horizon, sun, day, glow, stars, narrow].join(" "),
});
