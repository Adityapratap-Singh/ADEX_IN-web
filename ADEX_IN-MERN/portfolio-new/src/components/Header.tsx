import { copy, navigation, portfolioLinks } from '../data/mockData';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  readonly theme: Theme;
  readonly onToggleTheme: () => void;
  readonly sfxOn: boolean;
  readonly onToggleSfx: () => void;
}

export function Header({ theme, onToggleTheme, sfxOn, onToggleSfx }: HeaderProps) {
  const arcade = theme === 'arcade';

  return (
    <header>
      <div className="wrap">
        <a className="logo" href={portfolioLinks.logo}>{copy.logo}</a>
        <div className="header-right">
          <nav aria-label={copy.navigationLabel}>
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="tool-btn"
              type="button"
              aria-pressed={arcade}
              aria-label={arcade ? copy.themeSwitchToPaper : copy.themeSwitchToArcade}
              onClick={onToggleTheme}
            >
              <span aria-hidden="true">{arcade ? '☀' : '☾'}</span>
              <span className="tool-text">{arcade ? copy.themeToPaper : copy.themeToArcade}</span>
            </button>
            <button
              className="tool-btn"
              type="button"
              aria-pressed={sfxOn}
              aria-label={sfxOn ? copy.soundTurnOff : copy.soundTurnOn}
              onClick={onToggleSfx}
            >
              <span aria-hidden="true">♪</span>
              <span className="tool-text">{sfxOn ? copy.soundOn : copy.soundOff}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
