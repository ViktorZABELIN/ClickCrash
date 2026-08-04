export interface SettingsState {
  sound: boolean;
  vibration: boolean;
}

export const SETTINGS_KEY = 'clickcrash-settings';

const DEFAULTS: SettingsState = {
  sound: true,
  vibration: true,
};

export class SettingsManager {
  sound = DEFAULTS.sound;
  vibration = DEFAULTS.vibration;

  load(): void {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<SettingsState>;
      this.sound = typeof parsed.sound === 'boolean' ? parsed.sound : DEFAULTS.sound;
      this.vibration = typeof parsed.vibration === 'boolean' ? parsed.vibration : DEFAULTS.vibration;
    } catch {
      // keep defaults
    }
  }

  save(): void {
    try {
      const payload: SettingsState = {
        sound: this.sound,
        vibration: this.vibration,
      };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota / private mode
    }
  }

  setSound(enabled: boolean): void {
    this.sound = enabled;
    this.save();
  }

  setVibration(enabled: boolean): void {
    this.vibration = enabled;
    this.save();
  }
}
