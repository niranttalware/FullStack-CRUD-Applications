import { Component, Input } from '@angular/core';

const PALETTES = [
  { paper: '#f2b632', ink: '#22130c', shape: '#d8432b' },
  { paper: '#cf3f2a', ink: '#fff1d6', shape: '#8f2119' },
  { paper: '#1f5c63', ink: '#f9e8c6', shape: '#f2b632' },
  { paper: '#e9dcc3', ink: '#26202b', shape: '#e0705a' },
  { paper: '#383d8c', ink: '#fbe6d8', shape: '#f07f5a' },
  { paper: '#f0a3a0', ink: '#3b1022', shape: '#fff1d6' },
];
const MOTIFS = 6;

/** Draws a poster from a movie's title. The same title always gives the same poster. */
@Component({
  selector: 'app-poster',
  standalone: false,
  templateUrl: './poster.component.html',
  styleUrl: './poster.component.css'
})
export class PosterComponent {
  @Input() name = '';
  @Input() year: number | string | null = '';

  readonly rays = Array.from({ length: 12 }, (_, i) => i * 30);

  private get hash(): number {
    let h = 7;
    for (const ch of this.name.trim().toLowerCase()) {
      h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    }
    return h;
  }

  get palette() {
    return PALETTES[this.hash % PALETTES.length];
  }

  get motif(): number {
    return (this.hash >>> 9) % MOTIFS;
  }

  /** Largest title size (in % of poster width) that keeps every word on one line. */
  get titleSize(): string {
    const text = this.name.trim() || 'Untitled';
    const longestWord = Math.max(...text.split(/\s+/).map(w => w.length));
    const size = Math.min(44, 195 / longestWord, Math.sqrt(8500 / text.length));
    return `${Math.max(size, 9).toFixed(1)}cqw`;
  }
}
