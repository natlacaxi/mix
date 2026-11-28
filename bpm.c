// Détecteur de BPM. Compiler : gcc -O2 bpm.c -o bpm -lm   Usage : ./bpm piste.wav
// Attend un WAV PCM 16 bits mono 44,1 kHz (en-tête de 44 octets).
#include <stdio.h>
#include <math.h>
#define H 441            /* 100 trames/seconde */
#define N 60000
static float e[N];
int main(int c, char **v) {
  if (c < 2) { puts("usage: bpm fichier.wav"); return 1; }
  FILE *f = fopen(v[1], "rb"); if (!f) { perror("open"); return 1; }
  fseek(f, 44, SEEK_SET);
  short b[H]; int n = 0;
  while (n < N && fread(b, 2, H, f) == H) { double s = 0; for (int i = 0; i < H; i++) s += (double)b[i] * b[i]; e[n++] = sqrt(s / H); }
  fclose(f); if (n < 500) { puts("piste trop courte"); return 1; }
  for (int i = n - 1; i > 0; i--) { float d = e[i] - e[i-1]; e[i] = d > 0 ? d : 0; } e[0] = 0;
  int bl = 30; double best = 0;
  for (int lag = 30; lag <= 100; lag++) { double s = 0; for (int i = lag; i < n; i++) s += e[i] * e[i-lag]; if (s > best) { best = s; bl = lag; } }
  printf("BPM ~ %.1f\n", 6000.0 / bl); return 0;
}
