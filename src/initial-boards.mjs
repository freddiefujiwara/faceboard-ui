// 04A1 confirmed initial-screen design (approved 2026-12-27).
// Board values and wording are used unchanged; state display only, no audio sync.
export const idleBoard = {
  "schema": 2,
  "demo": true,
  "orientation": "landscape",
  "objects": [
    {
      "id": "background",
      "type": "rect",
      "x": 0,
      "y": 0,
      "w": 1200,
      "h": 675,
      "color": "#E4EBEF"
    },
    {
      "id": "surface",
      "type": "rect",
      "x": 36,
      "y": 32,
      "w": 1128,
      "h": 611,
      "color": "#F5F7F8"
    },
    {
      "id": "brand",
      "type": "text",
      "x": 76,
      "y": 62,
      "w": 220,
      "h": 27,
      "color": "#526D7D",
      "text": "Faceboard"
    },
    {
      "id": "state-dot",
      "type": "ellipse",
      "x": 985,
      "y": 72,
      "w": 13,
      "h": 13,
      "color": "#6C899B"
    },
    {
      "id": "state",
      "type": "text",
      "x": 1009,
      "y": 61,
      "w": 130,
      "h": 23,
      "color": "#526D7D",
      "text": "待機中"
    },
    {
      "id": "halo",
      "type": "ellipse",
      "x": 422,
      "y": 115,
      "w": 356,
      "h": 356,
      "color": "#D5E1E8"
    },
    {
      "id": "shadow",
      "type": "ellipse",
      "x": 442,
      "y": 136,
      "w": 316,
      "h": 326,
      "color": "#C9D8E1"
    },
    {
      "id": "face",
      "type": "ellipse",
      "x": 442,
      "y": 125,
      "w": 316,
      "h": 316,
      "color": "#F8FAFA"
    },
    {
      "id": "left-eye",
      "type": "ellipse",
      "x": 523,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "right-eye",
      "type": "ellipse",
      "x": 646,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "left-cheek",
      "type": "ellipse",
      "x": 497,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "right-cheek",
      "type": "ellipse",
      "x": 672,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "mouth",
      "type": "polygon",
      "x": 563,
      "y": 296,
      "w": 74,
      "h": 32,
      "color": "#526C7E",
      "points": [
        [
          0,
          0.18
        ],
        [
          0.0625,
          0.28729967710887055
        ],
        [
          0.125,
          0.3904758878007994
        ],
        [
          0.1875,
          0.4855636281607812
        ],
        [
          0.25,
          0.5689087296526012
        ],
        [
          0.3125,
          0.6373082867664
        ],
        [
          0.375,
          0.6881337428812078
        ],
        [
          0.4375,
          0.7194319042217767
        ],
        [
          0.5,
          0.73
        ],
        [
          0.5625,
          0.7194319042217767
        ],
        [
          0.625,
          0.6881337428812078
        ],
        [
          0.6875,
          0.6373082867664001
        ],
        [
          0.75,
          0.5689087296526012
        ],
        [
          0.8125,
          0.4855636281607812
        ],
        [
          0.875,
          0.39047588780079945
        ],
        [
          0.9375,
          0.2872996771088707
        ],
        [
          1,
          0.18000000000000005
        ],
        [
          0.9375,
          0.3360722576129029
        ],
        [
          0.875,
          0.4861467458920719
        ],
        [
          0.8125,
          0.6244561864156817
        ],
        [
          0.75,
          0.7456854249492382
        ],
        [
          0.6875,
          0.8451756898420364
        ],
        [
          0.625,
          0.9191036260090295
        ],
        [
          0.5625,
          0.9646282243225843
        ],
        [
          0.5,
          0.98
        ],
        [
          0.4375,
          0.9646282243225843
        ],
        [
          0.375,
          0.9191036260090295
        ],
        [
          0.3125,
          0.8451756898420362
        ],
        [
          0.25,
          0.745685424949238
        ],
        [
          0.1875,
          0.6244561864156817
        ],
        [
          0.125,
          0.48614674589207185
        ],
        [
          0.0625,
          0.3360722576129026
        ]
      ]
    },
    {
      "id": "headline",
      "type": "text",
      "x": 435,
      "y": 510,
      "w": 375,
      "h": 33,
      "color": "#314D60",
      "text": "何でもお聞きください"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 359,
      "y": 563,
      "w": 527,
      "h": 21,
      "color": "#526D7D",
      "text": "たとえば「今日の予約は？」と聞いてみてください"
    }
  ]
};
export const speakingBoard = {
  "schema": 2,
  "demo": true,
  "orientation": "landscape",
  "objects": [
    {
      "id": "background",
      "type": "rect",
      "x": 0,
      "y": 0,
      "w": 1200,
      "h": 675,
      "color": "#E4EBEF"
    },
    {
      "id": "surface",
      "type": "rect",
      "x": 36,
      "y": 32,
      "w": 1128,
      "h": 611,
      "color": "#F5F7F8"
    },
    {
      "id": "brand",
      "type": "text",
      "x": 76,
      "y": 62,
      "w": 220,
      "h": 27,
      "color": "#526D7D",
      "text": "Faceboard"
    },
    {
      "id": "state-dot",
      "type": "ellipse",
      "x": 985,
      "y": 72,
      "w": 13,
      "h": 13,
      "color": "#6C899B"
    },
    {
      "id": "state",
      "type": "text",
      "x": 1009,
      "y": 61,
      "w": 130,
      "h": 23,
      "color": "#526D7D",
      "text": "発話中"
    },
    {
      "id": "halo",
      "type": "ellipse",
      "x": 422,
      "y": 115,
      "w": 356,
      "h": 356,
      "color": "#D5E1E8"
    },
    {
      "id": "shadow",
      "type": "ellipse",
      "x": 442,
      "y": 136,
      "w": 316,
      "h": 326,
      "color": "#C9D8E1"
    },
    {
      "id": "face",
      "type": "ellipse",
      "x": 442,
      "y": 125,
      "w": 316,
      "h": 316,
      "color": "#F8FAFA"
    },
    {
      "id": "left-eye",
      "type": "ellipse",
      "x": 523,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "right-eye",
      "type": "ellipse",
      "x": 646,
      "y": 233,
      "w": 31,
      "h": 48,
      "color": "#466276",
      "animation": {
        "durationMs": 5400,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 1
          },
          {
            "t": 4700,
            "scaleY": 1
          },
          {
            "t": 4780,
            "scaleY": 0.12
          },
          {
            "t": 4900,
            "scaleY": 1
          },
          {
            "t": 5400,
            "scaleY": 1
          }
        ]
      }
    },
    {
      "id": "left-cheek",
      "type": "ellipse",
      "x": 497,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "right-cheek",
      "type": "ellipse",
      "x": 672,
      "y": 295,
      "w": 31,
      "h": 12,
      "color": "#E2D6D6"
    },
    {
      "id": "mouth",
      "type": "ellipse",
      "x": 568,
      "y": 303,
      "w": 64,
      "h": 28,
      "color": "#526C7E",
      "animation": {
        "durationMs": 540,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.54,
            "scaleX": 1
          },
          {
            "t": 130,
            "scaleY": 1,
            "scaleX": 0.94
          },
          {
            "t": 280,
            "scaleY": 0.5,
            "scaleX": 1
          },
          {
            "t": 390,
            "scaleY": 0.83,
            "scaleX": 0.96
          },
          {
            "t": 540,
            "scaleY": 0.54,
            "scaleX": 1
          }
        ]
      }
    },
    {
      "id": "voice-0",
      "type": "ellipse",
      "x": 570,
      "y": 468.5,
      "w": 5,
      "h": 9,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 260,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-1",
      "type": "ellipse",
      "x": 586,
      "y": 464.5,
      "w": 5,
      "h": 17,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 295,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-2",
      "type": "ellipse",
      "x": 602,
      "y": 459.5,
      "w": 5,
      "h": 27,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 330,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-3",
      "type": "ellipse",
      "x": 618,
      "y": 464.5,
      "w": 5,
      "h": 17,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 365,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "voice-4",
      "type": "ellipse",
      "x": 634,
      "y": 468.5,
      "w": 5,
      "h": 9,
      "color": "#6C899B",
      "animation": {
        "durationMs": 650,
        "iterations": "infinite",
        "keyframes": [
          {
            "t": 0,
            "scaleY": 0.6
          },
          {
            "t": 400,
            "scaleY": 1
          },
          {
            "t": 650,
            "scaleY": 0.6
          }
        ]
      }
    },
    {
      "id": "headline",
      "type": "text",
      "x": 468,
      "y": 510,
      "w": 308,
      "h": 33,
      "color": "#314D60",
      "text": "お話ししています"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 443,
      "y": 563,
      "w": 359,
      "h": 21,
      "color": "#526D7D",
      "text": "お店のこと、一緒に進めましょう"
    }
  ]
};
export function initialBoardForState(state) {
  return state === 'speaking' ? speakingBoard : idleBoard;
}


// Reuse the approved face without its text or full-screen background.
// Scale the face into a small landscape board with a transparent host.
const avatarIds=new Set(['halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
export const speakingAvatarBoard={
  schema:2,demo:true,orientation:'landscape',
  objects:speakingBoard.objects.filter(object=>avatarIds.has(object.id)).map(object=>({
    ...object,x:(object.x-600)*1.6+600,y:(object.y-293)*1.6+337.5,w:object.w*1.6,h:object.h*1.6
  }))
};
