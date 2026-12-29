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
      "x": 227,
      "y": 510,
      "w": 746,
      "h": 33,
      "color": "#314D60",
      "text": "音量ボタンを押すかマイクボタンを押してください"
    },
    {
      "id": "hint",
      "type": "text",
      "x": 359,
      "y": 563,
      "w": 527,
      "h": 21,
      "color": "#526D7D",
      "text": "押してから「今日の予定は？」と聞いてみてください"
    },
    {
      "id": "mic-arrow",
      "type": "image",
      "x": 980,
      "y": 470,
      "w": 150,
      "h": 150,
      "src": "data:image/png;base64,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"
    },
    {
      "id": "volume-arrow",
      "type": "image",
      "x": 70,
      "y": 470,
      "w": 150,
      "h": 150,
      "src": "data:image/png;base64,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"
    },
    {
      "id": "volume-label",
      "type": "text",
      "x": 20,
      "y": 628,
      "w": 200,
      "h": 24,
      "color": "#446C89",
      "text": "+/-音量ボタン"
    },
    {
      "id": "mic-label",
      "type": "text",
      "x": 1048,
      "y": 628,
      "w": 140,
      "h": 24,
      "color": "#446C89",
      "text": "マイク"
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
      "text": "そのままお話しください"
    }
  ]
};
// Disconnected: face only, no wording, arrows or labels. Connection is
// decided by the host (Faceboard's EventSource: a screen event means
// connected, an error or no screen yet means disconnected).
const faceOnlyIds=new Set(['background','surface','halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
export const disconnectedBoard={
  schema:2,demo:true,orientation:'landscape',
  objects:idleBoard.objects.filter(object=>faceOnlyIds.has(object.id))
};
export function initialBoardForState(state,connected=true) {
  if(!connected)return disconnectedBoard;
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
