import type { ComponentProps, ReactNode } from "react";
import { favorites as demoFavorites } from "./demo";
import {
  Canvas,
  ContentCard,
  palette,
  Sidebar,
  SpaceBackground,
  spaceOrder,
  Toolbar,
  TrafficLights,
  WindowFrame,
  type Row,
  type SpaceTheme,
} from "./primitives";

type CraWindowProps = {
  theme: SpaceTheme;
  pinned: Row[];
  today: Row[];
  /** Points; the demo windows match the 1280 × 800 reference captures. */
  width?: number;
  height?: number;
  sidebarWidth?: number;
  favorites?: ComponentProps<typeof Sidebar>["favorites"] | null;
  selectedFavorite?: number;
  toolbar: ComponentProps<typeof Toolbar>;
  page: ReactNode;
  /** Floats over the whole window, e.g. the command bar. */
  overlay?: ReactNode;
  className?: string;
};

/** A complete Cra main window: tinted sidebar on the left, the page card on the right. */
export function CraWindow({
  theme,
  pinned,
  today,
  width = 1280,
  height = 800,
  sidebarWidth = 268,
  favorites = demoFavorites,
  selectedFavorite,
  toolbar,
  page,
  overlay,
  className,
}: CraWindowProps) {
  const p = palette(theme);
  return (
    <Canvas width={width} height={height} className={className}>
      <WindowFrame>
        <SpaceBackground p={p}>
          <Sidebar
            theme={theme}
            width={sidebarWidth}
            favorites={favorites ?? undefined}
            selectedFavorite={selectedFavorite}
            pinned={pinned}
            today={today}
            active={spaceOrder.indexOf(theme)}
          />
          <ContentCard left={sidebarWidth} toolbar={<Toolbar {...toolbar} />}>
            {page}
          </ContentCard>
          <TrafficLights />
          {overlay}
        </SpaceBackground>
      </WindowFrame>
    </Canvas>
  );
}
