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
