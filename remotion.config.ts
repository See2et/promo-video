import {Config} from '@remotion/cli/config';

// Keep source documents outside the Studio and render bundles.
Config.setPublicDir('assets/media');
Config.setVideoImageFormat('png');
Config.setCodec('h264');
