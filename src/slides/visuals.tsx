import {useCallback, useLayoutEffect, useRef, useState, type ComponentType} from 'react';
import {AbsoluteFill, Easing, Freeze, interpolate, useBufferState, useCurrentFrame, useVideoConfig} from 'remotion';
import {ActivityBackdrop} from '../components/ActivityBackdrop';
import {Bamboo} from '../components/Bamboo';
import {CampusBuildings} from '../components/CampusBuildings';
import {CampusMap} from '../components/CampusMap';
import {ltShots} from '../config/assets';
import {mapCredits} from '../config/copy';
import {colors, layout, type} from '../config/design';
import {campusFocus, campusProjection, clubRoomBuilding, mapView, wideZoom} from '../config/map';
import {ease} from '../config/motion';
import {video} from '../config/timeline';
import {FestivalGallery} from '../scenes/Festival';
import {LtFootage} from '../scenes/LtScene';
import type {SlidePlayback} from './SlidePlayer';
import type {SlideVisual} from './types';

export type SlideVisualProps = {paused?: boolean};

export const campusIntroFrames = 3 * video.fps;
export const campusLoopFrames = 36 * video.fps;
const campusLoopZoom = 18.0;
const campusLoopPitch = 49;
const campusLoopStartYaw = -32;
const campusLoopCenter = {x: 710, y: 560};
const calloutBadgeWidth = 304;
const calloutBadgeHeight = 60;
const endingEntranceFrames = 48;
const ltWidth = 1008;

const ltWindows = (() => {
  let cursor = 0;
  return ltShots.map(shot => {
    const fromFrame = cursor;
    const durationFrames = shot.seconds * video.fps;
    cursor += durationFrames;
    return {...shot, fromFrame, durationFrames};
  });
})();

const ltTotalFrames = ltWindows.reduce((sum, shot) => sum + shot.durationFrames, 0);

function findLtShotIndex(frame: number): number {
  const wrapped = ((frame % ltTotalFrames) + ltTotalFrames) % ltTotalFrames;
  const index = ltWindows.findIndex(shot => wrapped < shot.fromFrame + shot.durationFrames);
  return index === -1 ? 0 : index;
}

function isShotReady(layer: HTMLDivElement | null | undefined, startSeconds: number): boolean {
  const element = layer?.querySelector('video');
  if (!element) return false;
  return (
    element.readyState >= 2 &&
    !element.seeking &&
    element.videoWidth > 0 &&
    Math.abs(element.currentTime - startSeconds) < 0.35
  );
}

function CampusStageFrame({
  zoom,
  yaw,
  pitch,
  detail,
  streets,
  calloutOpacity,
}: {
  zoom: number;
  yaw: number;
  pitch: number;
  detail: number;
  streets: number;
  calloutOpacity: number;
}) {
  const {project} = campusProjection(zoom, yaw, pitch, campusFocus, campusLoopCenter);
  const [clubX, clubY] = project(clubRoomBuilding.x, clubRoomBuilding.y, clubRoomBuilding.height);

  // Pull the callout smoothly inward toward the viewport center so it never jumps or clips across 360°.
  const vx = campusLoopCenter.x - clubX;
  const vy = campusLoopCenter.y - clubY;
  const dist = Math.hypot(vx, vy) || 1;
  const ux = vx / dist;
  const uy = vy / dist;
  const badgeCenterX = Math.max(
    260 + calloutBadgeWidth / 2,
    Math.min(mapView.width - 36 - calloutBadgeWidth / 2, clubX + ux * 210),
  );
  const badgeCenterY = Math.max(
    210 + calloutBadgeHeight / 2,
    Math.min(mapView.height - 60 - calloutBadgeHeight / 2, clubY + uy * 120),
  );

  return <AbsoluteFill style={{background: colors.paper, fontFamily: type.family}}>
    <CampusMap zoom={zoom} yaw={yaw} pitch={pitch} detail={detail} streets={streets}
      focus={campusFocus} center={campusLoopCenter}
      overlay={calloutOpacity > 0 ? () => <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: calloutOpacity,
      }}>
        <svg width={mapView.width} height={mapView.height} style={{position: 'absolute', inset: 0}}>
          <line
            x1={clubX}
            y1={clubY}
            x2={badgeCenterX}
            y2={badgeCenterY}
            stroke={colors.paper}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <line
            x1={clubX}
            y1={clubY}
            x2={badgeCenterX}
            y2={badgeCenterY}
            stroke={colors.keioRed}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <circle cx={clubX} cy={clubY} r={16} fill="none" stroke={colors.keioRed} strokeWidth={3} opacity={0.45}/>
          <circle cx={clubX} cy={clubY} r={8} fill={colors.keioRed} stroke={colors.paper} strokeWidth={3}/>
        </svg>
        <div
          data-clubroom-callout="true"
          data-campus-yaw={yaw.toFixed(1)}
          style={{
            position: 'absolute',
            left: badgeCenterX,
            top: badgeCenterY,
            transform: 'translate(-50%, -50%)',
            padding: '10px 20px',
            background: colors.keioRed,
            color: colors.paper,
            border: `3px solid ${colors.paper}`,
            boxShadow: '0 6px 20px rgba(20, 20, 20, 0.22)',
            fontSize: 28,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
          }}
        >
          SVRC 部室（Φ館）
        </div>
      </div> : undefined}/>
    <AbsoluteFill style={{
      background: colors.paper,
      clipPath: 'polygon(0 0, 900px 0, 816px 100%, 0 100%)',
    }}/>
    <div style={{
      position: 'absolute',
      left: layout.margin,
      bottom: 28,
      fontSize: 18,
      lineHeight: 1.4,
      color: colors.charcoal,
      opacity: 0.72,
      background: colors.paper,
      paddingRight: 16,
    }}>
      {mapCredits.map}<br/>{mapCredits.buildings}
    </div>
  </AbsoluteFill>;
}

export function CampusIntro(_props: SlideVisualProps) {
  const frame = useCurrentFrame();
  const travel = interpolate(frame, [0, 152], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.13, 0, 0.79, 1),
  });
  const zoom = wideZoom + (campusLoopZoom - wideZoom) * travel;
  const streets = ease(frame, 104, 24);
  const detail = ease(frame, 118, 24);
  const pitch = interpolate(frame, [104, 162], [0, campusLoopPitch], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const yaw = interpolate(frame, [96, 162], [0, campusLoopStartYaw], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const calloutOpacity = ease(frame, 144, 24);

  return <CampusStageFrame
    zoom={zoom}
    yaw={yaw}
    pitch={pitch}
    detail={detail}
    streets={streets}
    calloutOpacity={calloutOpacity}
  />;
}

export function CampusLoop(_props: SlideVisualProps) {
  const frame = useCurrentFrame();
  const progress = ((frame % campusLoopFrames) + campusLoopFrames) % campusLoopFrames / campusLoopFrames;
  const yaw = campusLoopStartYaw + progress * 360;

  return <CampusStageFrame
    zoom={campusLoopZoom}
    yaw={yaw}
    pitch={campusLoopPitch}
    detail={1}
    streets={1}
    calloutOpacity={1}
  />;
}

function TanabataLoop(_props: SlideVisualProps) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <AbsoluteFill>
    <Bamboo/>
    <FestivalGallery frame={frame} duration={durationInFrames} loop/>
  </AbsoluteFill>;
}

// Reuses the retained LtFootage component across three permanently mounted Freeze
// layers so each shot stays pre-warmed at its in-point and delayed clips hold the
// outgoing shot's final in-range frame while delaying Player clock advancement.
function LtLoop({paused = false}: SlideVisualProps) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const buffer = useBufferState();
  const targetIndex = findLtShotIndex(frame);
  const [visibleIndex, setVisibleIndex] = useState(targetIndex);
  const [initialReady, setInitialReady] = useState(false);
  const holdFrameRef = useRef<number | null>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bufferHandleRef = useRef<{unblock: () => void} | null>(null);

  const releaseBuffer = useCallback(() => {
    bufferHandleRef.current?.unblock();
    bufferHandleRef.current = null;
  }, []);

  const waitingForInitial = !paused && !initialReady;
  const waitingForCut = !paused && initialReady && visibleIndex !== targetIndex;
  if (waitingForCut) {
    if (holdFrameRef.current === null) {
      const outgoingShot = ltWindows[visibleIndex];
      const outgoingVideo = layerRefs.current[visibleIndex]?.querySelector('video');
      const localFrame = outgoingVideo && outgoingVideo.readyState >= 1
        ? Math.max(
            0,
            Math.min(
              outgoingShot.durationFrames - 1,
              Math.round((outgoingVideo.currentTime - outgoingShot.startSeconds) * fps),
            ),
          )
        : outgoingShot.durationFrames - 1;
      holdFrameRef.current = outgoingShot.fromFrame + localFrame;
    }
  } else {
    holdFrameRef.current = null;
  }

  useLayoutEffect(() => {
    if (paused) {
      releaseBuffer();
      if (visibleIndex !== targetIndex) setVisibleIndex(targetIndex);
      return;
    }

    if (initialReady && visibleIndex === targetIndex) {
      releaseBuffer();
      return;
    }

    const incomingShot = ltWindows[targetIndex];
    const incomingLayer = layerRefs.current[targetIndex];

    if (isShotReady(incomingLayer, incomingShot.startSeconds)) {
      releaseBuffer();
      if (!initialReady) setInitialReady(true);
      if (visibleIndex !== targetIndex) setVisibleIndex(targetIndex);
      return;
    }

    // Pause the outgoing video in-range while waiting for a delayed cut.
    if (initialReady && visibleIndex !== targetIndex) {
      const outgoingShot = ltWindows[visibleIndex];
      const outgoingVideo = layerRefs.current[visibleIndex]?.querySelector('video');
      if (outgoingVideo) {
        const endTime = outgoingShot.startSeconds + outgoingShot.seconds;
        if (!outgoingVideo.paused) outgoingVideo.pause();
        if (outgoingVideo.readyState >= 1 && outgoingVideo.currentTime > endTime) {
          outgoingVideo.currentTime = endTime - 1 / fps;
        }
      }
    }

    if (!bufferHandleRef.current) {
      bufferHandleRef.current = buffer.delayPlayback();
    }

    const incomingVideo = incomingLayer?.querySelector('video');
    if (!incomingVideo) return;

    const checkIncoming = () => {
      if (isShotReady(incomingLayer, incomingShot.startSeconds)) {
        releaseBuffer();
        setInitialReady(true);
        setVisibleIndex(targetIndex);
      }
    };

    const events = ['loadeddata', 'canplay', 'canplaythrough', 'seeked'] as const;
    events.forEach(event => incomingVideo.addEventListener(event, checkIncoming));
    checkIncoming();
    return () => {
      events.forEach(event => incomingVideo.removeEventListener(event, checkIncoming));
    };
  }, [buffer, fps, initialReady, paused, releaseBuffer, targetIndex, visibleIndex]);

  useLayoutEffect(() => () => releaseBuffer(), [releaseBuffer]);

  return <AbsoluteFill style={{background: colors.ink}}>
    <ActivityBackdrop subject="lt"/>
    <div style={{position: 'absolute', left: 44, top: 0, bottom: 0, width: ltWidth}}>
      {ltWindows.map((shot, index) => {
        const active = index === visibleIndex;
        const holdingOutgoing = waitingForCut && active;
        const frozen = paused || waitingForInitial || waitingForCut || !active;
        const freezeFrame = holdingOutgoing
          ? (holdFrameRef.current ?? shot.fromFrame + shot.durationFrames - 1)
          : shot.fromFrame;

        return <div
          key={shot.file}
          ref={el => { layerRefs.current[index] = el; }}
          data-lt-shot={index}
          data-lt-active={active ? 'true' : 'false'}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: active ? 1 : 0,
            zIndex: active ? 2 : 1,
          }}
        >
          <Freeze active={frozen} frame={freezeFrame}>
            <LtFootage width={ltWidth}/>
          </Freeze>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
}

function EndingBackdrop(_props: SlideVisualProps) {
  const frame = useCurrentFrame();
  const opacity = 0.42 * ease(frame, 0, endingEntranceFrames - 1);
  return <AbsoluteFill style={{background: colors.ink}}>
    <AbsoluteFill aria-hidden="true" style={{opacity}}>
      <CampusBuildings width={video.width} backdrop zoom={19.05} yaw={-30} pitch={57}
        focus={campusFocus} center={{x: 820, y: 790}} detail={0}/>
    </AbsoluteFill>
  </AbsoluteFill>;
}

export const slideVisuals: Record<SlideVisual, {
  component: ComponentType<SlideVisualProps>;
  frames: number;
  playback: SlidePlayback;
}> = {
  campus: {component: CampusLoop, frames: campusLoopFrames, playback: 'loop'},
  tanabata: {component: TanabataLoop, frames: 15 * video.fps, playback: 'loop'},
  lt: {component: LtLoop, frames: ltTotalFrames, playback: 'loop'},
  ending: {component: EndingBackdrop, frames: endingEntranceFrames, playback: 'entrance'},
};
