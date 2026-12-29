// Draw the scene at the drawer's own width. No network fonts or remote art.
export function Vista({ night, weather = "" }) {
  const sky = night
    ? ["#232345", "#634d7b", "#e99277"]
    : ["#336765", "#79aca2", "#ffdb9c"];
  const peaks = night
    ? ["#825875", "#473853", "#302945", "#211e35"]
    : ["#809c88", "#467471", "#254d50", "#163838"];
  return (
    <svg
      class="vista"
      viewBox="0 0 420 172"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="air" x2="0" y2="1">
          {sky.map((color, i) => (
            <stop offset={i * 0.4} stop-color={color} />
          ))}
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop stop-color={sky[2]} />
          <stop offset="1" stop-color={peaks[1]} />
        </linearGradient>
        <path
          id="pine"
          d="M0 0 -4 11 -2 10 -7 18 -4 17 -10 28 -1 26 -1 31 1 31 1 26 10 28 4 17 7 18 2 10 4 11Z"
        />
      </defs>
      <path fill="url(#air)" d="M0 0H420V172H0Z" />
      <circle cx="265" cy="62" r="43" fill="#fff4c1" opacity=".13" />
      <circle cx="265" cy="62" r="30" fill="#ffebad" />
      {night &&
        Array.from({ length: 50 }, (_, i) => (
          <circle
            cx={(i * 37) % 420}
            cy={(i * 41) % 79}
            r={i % 3 === 0 ? 1 : 0.55}
            fill="#fff5d3"
          />
        ))}
      <path
        fill="#ffebcf"
        opacity=".5"
        d="M135 45h81l-47-3-6-3-14 3zM274 56h103l-44-3-12-5-8 4zM33 29h99L97 26l-22-6-9 4z"
      />
      <path
        fill={peaks[0]}
        d="M0 94l50-32 30 6 49-24 58 46 31-24 30 20 22-8 37 17 62-55 51 34v80H0Z"
      />
      <path
        fill="#fee6be"
        opacity=".65"
        d="m106 55 23-11 33 26-30-15 3 9-12-11zM348 59l21-19 24 16-23-7-11 12 3-9z"
      />
      <path
        fill={peaks[1]}
        d="M0 57l79 33 25-10 57 16 50-8 52 20 29-9 49-31 39-1 40-20v95H0Z"
      />
      <path fill="url(#water)" d="M0 110H420V172H0Z" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          stroke="#ffebad"
          opacity=".6"
          d={
            "M" +
            (159 + ((i * 47) % 148)) +
            " " +
            (111 + ((i * 11) % 44)) +
            "h" +
            (5 + ((i * 7) % 34))
          }
        />
      ))}
      <path
        fill={peaks[2]}
        d="M0 69l98 27 51 9 55 13L0 153ZM420 75l-92 20-26 15-50 21 168 28Z"
      />
      <g fill={peaks[3]}>
        <path d="M308 119V72h16v47zm-2-47 10-27 10 27zm17 36V81h18v27zm-3-27 13-10 12 10zM290 113V88h15v25zm-2-25 10-17 10 17z" />
        <path stroke={peaks[3]} d="M316 58V32" />
        <path d="M316 32l18 5-18 4" fill="#eb8654" />
        <path
          fill="#ffd087"
          d="M314 78h4v8h-4zm14 9h3v5h-3zm7 0h3v5h-3zm-39 6h3v5h-3z"
        />
        <path d="M0 92Q118 157 194 147l62 25H0ZM420 82l-51 19-44 32-93 39h188Z" />
        {Array.from({ length: 65 }, (_, i) => {
          const x = (i * 37) % 420;
          const edge = Math.min(x, 420 - x);
          const h = (0.6 + (i % 5) * 0.26) * (1.3 - edge / 145);
          return h > 0.22 ? (
            <use
              href="#pine"
              transform={
                "translate(" +
                x +
                " " +
                (108 + edge * 0.37 - h * 30) +
                ") scale(" +
                h +
                ")"
              }
            />
          ) : null;
        })}
      </g>
      {/mist|haze|fog/i.test(weather) && (
        <g fill="#c6e3df" opacity=".2">
          <path d="M0 82 Q90 70 212 86 T420 75V102H0Z" />
          <path d="M0 107 Q110 86 285 109 T420 105V120H0Z" />
        </g>
      )}
      {/snow|blizzard/i.test(weather) &&
        Array.from({ length: 90 }, (_, i) => (
          <circle
            cx={(i * 73) % 420}
            cy={(i * 53) % 172}
            r={i % 4 === 0 ? 2 : 1}
            fill="#edf7ff"
            opacity=".75"
          />
        ))}
      {/rain|storm|drizzle/i.test(weather) && (
        <g stroke="#b5ddeb" opacity=".48">
          {Array.from({ length: 86 }, (_, i) => (
            <path
              d={"M" + ((i * 53) % 420) + " " + ((i * 37) % 172) + "l-3 8"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
