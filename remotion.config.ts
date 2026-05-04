import { Config } from '@remotion/cli/config';

// Defaults are commented out to allow CLI overrides for different formats (WebM vs ProRes)

// 1. Set codec to ProRes
// Config.setCodec('prores');
// 2. Set profile to 4444 (the '4' at the end stands for Alpha)
// Config.setProResProfile('4444');
// 3. Set pixel format to support alpha (yuva = YUV + Alpha)
// Config.setPixelFormat('yuva444p10le');
// 4. Ensure individual frames are rendered as PNGs first (to keep alpha)
Config.setVideoImageFormat('png');