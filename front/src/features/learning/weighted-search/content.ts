// #541: 教材基準データ。各フェーズの図、質問、コードの唯一のフロント正本。
export const weightedMaterials = {
  "dijkstra": {
    "courseId": "course-algorithm-dijkstra-v1",
    "title": "ダイクストラ法",
    "intro": "道ごとに異なる移動コストを足し合わせ、最小コストの経路を見つける方法を学びます。",
    "phases": [
      {
        "phase": 1,
        "id": "dijkstra-motivation",
        "shortName": "導入",
        "formalName": "導入",
        "transitionOut": "bridge"
      },
      {
        "phase": 2,
        "id": "dijkstra-execution",
        "shortName": "動きの説明",
        "formalName": "動きの説明",
        "transitionOut": "bridge",
        "bridge": "候補を選ぶ順番と移動コストの更新を追ってみましょう。",
        "cardRarity": "RARE"
      },
      {
        "phase": 3,
        "id": "dijkstra-check",
        "shortName": "動きの確認",
        "formalName": "動きの確認問題",
        "transitionOut": "result",
        "bridge": "図を見て、次の操作と更新後のコストを確かめましょう。",
        "result": {
          "heading": "動きの確認問題が終わりました"
        }
      },
      {
        "phase": 4,
        "id": "dijkstra-code-mapping",
        "shortName": "動きとコード",
        "formalName": "動きとコードの対応",
        "transitionOut": "bridge",
        "bridge": "今の動きがコードでどう表現されるか見てみましょう。"
      },
      {
        "phase": 5,
        "id": "dijkstra-code-check",
        "shortName": "コードの確認",
        "formalName": "コードの確認問題",
        "transitionOut": "result",
        "bridge": "コードの空欄を埋めて、各処理の役割を確かめましょう。",
        "cardRarity": "COMMON",
        "result": {
          "heading": "コードの確認問題が終わりました"
        }
      },
      {
        "phase": 6,
        "id": "dijkstra-consolidation",
        "shortName": "応用問題",
        "formalName": "応用問題",
        "transitionOut": "result",
        "bridge": "異なる地図や境界ケースで考え方を使ってみましょう。",
        "result": {
          "heading": "応用問題が終わりました"
        }
      },
      {
        "phase": 7,
        "id": "dijkstra-implementation",
        "shortName": "自分で実装",
        "formalName": "自分で実装",
        "transitionOut": "final",
        "bridge": "最後は最短経路を返すプログラムを自分で完成させましょう。",
        "cardRarity": "EPIC"
      }
    ],
    "motivation": {
      "version": 1,
      "kind": "step-sequence",
      "id": "dijkstra-motivation",
      "phase": 1,
      "intervalMs": 3500,
      "steps": [
        {
          "id": "intro-1",
          "caption": "出発点AからゴールFへ、なるべく少ない移動コストでたどり着くにはどうすればいいでしょう？",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "introStage": 1,
              "introPath": []
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "intro-2",
          "caption": "AからC、Eを経由すると移動コストは11です。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "introStage": 2,
              "introPath": [
                "A",
                "C",
                "E",
                "F"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "intro-3",
          "caption": "AからB、Dを経由すると同じ3本の道でもコストは6になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "introStage": 3,
              "introPath": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "intro-4",
          "caption": "まずは出発点の隣へ進むコストを記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "introStage": 4,
              "introPath": []
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "intro-5",
          "caption": "今のところ最も小さい移動コストの候補から選ぶ方法がダイクストラ法です。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "introStage": 5,
              "introPath": []
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        }
      ]
    },
    "execution": {
      "version": 1,
      "kind": "step-sequence",
      "id": "dijkstra-execution",
      "phase": 2,
      "intervalMs": 3500,
      "steps": [
        {
          "id": "1-init-start-none",
          "caption": "出発点Aまでの移動コストを0として、候補に追加します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "2-select-A-none",
          "caption": "候補の中で移動コストが最小のA（0）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "3-relax-A-B",
          "caption": "Aを経由するとBへのコストが2になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          }
        },
        {
          "id": "4-relax-A-C",
          "caption": "Aを経由するとCへのコストが1になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "5-select-C-none",
          "caption": "候補の中で移動コストが最小のC（1）を選びます。",
          "prediction": {
            "prompt": "候補の中で、次に選ばれるのは、どれ？",
            "choices": [
              {
                "id": "b",
                "text": "B（コスト2）"
              },
              {
                "id": "c",
                "text": "C（コスト1）"
              }
            ],
            "correctChoiceId": "c"
          },
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "C",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "6-keep-C-A",
          "caption": "Cを経由するとAへのコストは2となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "C",
              "to": "A",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "A"
              }
            ]
          }
        },
        {
          "id": "7-relax-C-E",
          "caption": "Cを経由するとEへのコストが6になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "B",
                "E"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          }
        },
        {
          "id": "8-select-B-none",
          "caption": "候補の中で移動コストが最小のB（2）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "9-keep-B-A",
          "caption": "Bを経由するとAへのコストは4となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          }
        },
        {
          "id": "10-relax-B-D",
          "caption": "Bを経由するとDへのコストが4になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          }
        },
        {
          "id": "11-relax-B-E",
          "caption": "Bを経由するとEへのコストが4になるので、距離と前の場所を更新します。",
          "prediction": {
            "prompt": "Bを経由すると、Eのコストはどうなる？",
            "choices": [
              {
                "id": "to-4",
                "text": "4に下がる"
              },
              {
                "id": "stay-6",
                "text": "6のまま変わらない"
              },
              {
                "id": "to-5",
                "text": "5に下がる"
              }
            ],
            "correctChoiceId": "to-4"
          },
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          }
        },
        {
          "id": "12-select-D-none",
          "caption": "候補の中で移動コストが最小のD（4）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "13-keep-D-B",
          "caption": "Dを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          }
        },
        {
          "id": "14-relax-D-F",
          "caption": "Dを経由するとFへのコストが6になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "E",
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          }
        },
        {
          "id": "15-select-E-none",
          "caption": "候補の中で移動コストが最小のE（4）を選びます。",
          "prediction": {
            "prompt": "候補の中で、次に選ばれるのは、どれ？",
            "choices": [
              {
                "id": "e",
                "text": "E（コスト4）"
              },
              {
                "id": "f",
                "text": "F（コスト6）"
              }
            ],
            "correctChoiceId": "e"
          },
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "E",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "16-keep-E-B",
          "caption": "Eを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "B"
              }
            ]
          }
        },
        {
          "id": "17-keep-E-C",
          "caption": "Eを経由するとCへのコストは9となり、記録済みのコスト1より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "C",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "18-keep-E-F",
          "caption": "Eを経由するとFへのコストは9となり、記録済みのコスト6より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "F",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "F"
              }
            ]
          }
        },
        {
          "id": "19-select-F-none",
          "caption": "候補の中で移動コストが最小のF（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "20-finish-F-none",
          "caption": "ゴールFから前の場所をたどると、最短経路A→B→D→F（コスト6）が分かります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          }
        }
      ]
    },
    "mapping": {
      "version": 1,
      "kind": "step-sequence",
      "id": "dijkstra-code-mapping",
      "phase": 4,
      "intervalMs": 3500,
      "code": {
        "id": "dijkstra-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def dijkstra(graph, start, goal):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "steps": [
        {
          "id": "1-init-start-none-define",
          "caption": "出発点とゴールを受け取り、最短経路を返す関数を用意します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "define-function"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": null,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "define-function"
          ]
        },
        {
          "id": "1-init-start-none-distance",
          "caption": "出発点Aまでの移動コストを0として記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "init-distance"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-distance"
          ]
        },
        {
          "id": "1-init-start-none-parent",
          "caption": "各地点の前の場所を記録する表を用意します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "init-parent"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-parent"
          ]
        },
        {
          "id": "1-init-start-none-frontier",
          "caption": "出発点Aを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "init-frontier"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-frontier"
          ]
        },
        {
          "id": "2-select-A-none-while",
          "caption": "候補にAが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "2-select-A-none-select",
          "caption": "候補の中で移動コストが最小のA（0）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "2-select-A-none-remove",
          "caption": "Aを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "2-select-A-none-goal-check",
          "caption": "Aはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "3-relax-A-B-for",
          "caption": "Aの隣のBを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "3-relax-A-B-candidate",
          "caption": "Aを経由すると、Bまでのコストは0+2=2になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "3-relax-A-B-condition",
          "caption": "Bのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "3-relax-A-B-distance",
          "caption": "Bの移動コストを2に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "3-relax-A-B-parent",
          "caption": "Bの前の場所をAと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "3-relax-A-B-frontier",
          "caption": "Bを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "4-relax-A-C-for",
          "caption": "Aの隣のCを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "4-relax-A-C-candidate",
          "caption": "Aを経由すると、Cまでのコストは0+1=1になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "4-relax-A-C-condition",
          "caption": "Cのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "4-relax-A-C-distance",
          "caption": "Cの移動コストを1に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "4-relax-A-C-parent",
          "caption": "Cの前の場所をAと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "4-relax-A-C-frontier",
          "caption": "Cを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "5-select-C-none-while",
          "caption": "候補にC、Bが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "5-select-C-none-select",
          "caption": "候補の中で移動コストが最小のC（1）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "C",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C",
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "5-select-C-none-remove",
          "caption": "Cを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "C",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "5-select-C-none-goal-check",
          "caption": "Cはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "C",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "6-keep-C-A-for",
          "caption": "Cの隣のAを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "C",
              "to": "A",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "6-keep-C-A-candidate",
          "caption": "Cを経由すると、Aまでのコストは1+1=2になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "C",
              "to": "A",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "6-keep-C-A-condition",
          "caption": "Cを経由するとAへのコストは2となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "C",
              "to": "A",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "7-relax-C-E-for",
          "caption": "Cの隣のEを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "7-relax-C-E-candidate",
          "caption": "Cを経由すると、Eまでのコストは1+5=6になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "7-relax-C-E-condition",
          "caption": "Eのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "7-relax-C-E-distance",
          "caption": "Eの移動コストを6に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "7-relax-C-E-parent",
          "caption": "Eの前の場所をCと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "7-relax-C-E-frontier",
          "caption": "Eを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "C",
              "to": "E",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "B",
                "E"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": [
              {
                "from": "C",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "8-select-B-none-while",
          "caption": "候補にB、Eが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "B",
                "E"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "8-select-B-none-select",
          "caption": "候補の中で移動コストが最小のB（2）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "B",
                "E"
              ],
              "selected": [
                "A",
                "C"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "8-select-B-none-remove",
          "caption": "Bを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "8-select-B-none-goal-check",
          "caption": "Bはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "9-keep-B-A-for",
          "caption": "Bの隣のAを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "9-keep-B-A-candidate",
          "caption": "Bを経由すると、Aまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "9-keep-B-A-condition",
          "caption": "Bを経由するとAへのコストは4となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "10-relax-B-D-for",
          "caption": "Bの隣のDを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "10-relax-B-D-candidate",
          "caption": "Bを経由すると、Dまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "10-relax-B-D-condition",
          "caption": "Dのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "10-relax-B-D-distance",
          "caption": "Dの移動コストを4に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "10-relax-B-D-parent",
          "caption": "Dの前の場所をBと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "10-relax-B-D-frontier",
          "caption": "Dを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "11-relax-B-E-for",
          "caption": "Bの隣のEを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "11-relax-B-E-candidate",
          "caption": "Bを経由すると、Eまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "11-relax-B-E-condition",
          "caption": "候補の4は、記録済みの6より小さいので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 6,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "11-relax-B-E-distance",
          "caption": "Eの移動コストを4に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "C",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "11-relax-B-E-parent",
          "caption": "Eの前の場所をBと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "11-relax-B-E-frontier",
          "caption": "Eはすでに候補に入っているので、そのままにします。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "12-select-D-none-while",
          "caption": "候補にD、Eが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "12-select-D-none-select",
          "caption": "候補の中で移動コストが最小のD（4）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "D",
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "12-select-D-none-remove",
          "caption": "Dを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "12-select-D-none-goal-check",
          "caption": "Dはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "13-keep-D-B-for",
          "caption": "Dの隣のBを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "13-keep-D-B-candidate",
          "caption": "Dを経由すると、Bまでのコストは4+2=6になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "13-keep-D-B-condition",
          "caption": "Dを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "14-relax-D-F-for",
          "caption": "Dの隣のFを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "14-relax-D-F-candidate",
          "caption": "Dを経由すると、Fまでのコストは4+2=6になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "14-relax-D-F-condition",
          "caption": "Fのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "14-relax-D-F-distance",
          "caption": "Fの移動コストを6に更新します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "14-relax-D-F-parent",
          "caption": "Fの前の場所をDと記録します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "E"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "14-relax-D-F-frontier",
          "caption": "Fを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "E",
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "15-select-E-none-while",
          "caption": "候補にE、Fが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "E",
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "15-select-E-none-select",
          "caption": "候補の中で移動コストが最小のE（4）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "E",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "E",
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "15-select-E-none-remove",
          "caption": "Eを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "E",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "15-select-E-none-goal-check",
          "caption": "Eはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "E",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "16-keep-E-B-for",
          "caption": "Eの隣のBを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "B",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "16-keep-E-B-candidate",
          "caption": "Eを経由すると、Bまでのコストは4+2=6になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "16-keep-E-B-condition",
          "caption": "Eを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "17-keep-E-C-for",
          "caption": "Eの隣のCを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "C",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "17-keep-E-C-candidate",
          "caption": "Eを経由すると、Cまでのコストは4+5=9になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "C",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "17-keep-E-C-condition",
          "caption": "Eを経由するとCへのコストは9となり、記録済みのコスト1より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "C",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "18-keep-E-F-for",
          "caption": "Eの隣のFを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "F",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "18-keep-E-F-candidate",
          "caption": "Eを経由すると、Fまでのコストは4+5=9になります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "F",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "18-keep-E-F-condition",
          "caption": "Eを経由するとFへのコストは9となり、記録済みのコスト6より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "E",
              "to": "F",
              "candidate": 9,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": [
              {
                "from": "E",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "19-select-F-none-while",
          "caption": "候補にFが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "19-select-F-none-select",
          "caption": "候補の中で移動コストが最小のF（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [
                "F"
              ],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "19-select-F-none-remove",
          "caption": "Fを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "20-finish-F-none-goal-check",
          "caption": "Fはゴールなので、最短経路をたどります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "20-finish-F-none-path-start",
          "caption": "経路の最後に、ゴールFを置きます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "path-start"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-start"
          ]
        },
        {
          "id": "20-finish-F-none-loop-D",
          "caption": "経路の先頭のFは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "20-finish-F-none-insert-D",
          "caption": "Fの前の場所Dを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "20-finish-F-none-loop-B",
          "caption": "経路の先頭のDは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "20-finish-F-none-insert-B",
          "caption": "Dの前の場所Bを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "20-finish-F-none-loop-A",
          "caption": "経路の先頭のBは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "20-finish-F-none-insert-A",
          "caption": "Bの前の場所Aを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "20-finish-F-none-loop-end",
          "caption": "経路の先頭が出発点Aになったので、たどるのを終えます。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "20-finish-F-none-return",
          "caption": "最短経路A→B→D→F（コスト6）を返します。",
          "canvas": {
            "data": {
              "mode": "dijkstra",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": null,
              "codeFocus": [
                "return-path"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "E": "B",
                "D": "B",
                "F": "D"
              },
              "frontier": [],
              "selected": [
                "A",
                "C",
                "B",
                "D",
                "E",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "return-path"
          ]
        }
      ]
    },
    "check": {
      "version": 1,
      "kind": "concept-check",
      "id": "dijkstra-check",
      "phase": 3,
      "questions": [
        {
          "id": "next-first",
          "prompt": "次に選ぶ場所をタップしてください。",
          "stepId": "4-relax-A-C",
          "nodeIds": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "allowNone": false,
          "correctAnswer": {
            "kind": "node",
            "nodeId": "C"
          },
          "requires": null,
          "reviewStepIds": [
            "5-select-C-none"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "優先値が最小の候補を選べました。",
          "incorrectFeedback": "候補リストにある値を比べましょう。"
        },
        {
          "kind": "choice",
          "id": "update-first",
          "prompt": "CからEへ進むときに記録するコストはいくつですか？",
          "stepId": "5-select-C-none",
          "choices": [
            {
              "id": "c1",
              "text": "4"
            },
            {
              "id": "c2",
              "text": "6"
            },
            {
              "id": "c3",
              "text": "8"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-C-A"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "id": "next-second",
          "prompt": "隣を調べ終えたあと、次に選ぶ場所はどれですか？",
          "stepId": "7-relax-C-E",
          "nodeIds": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "allowNone": false,
          "correctAnswer": {
            "kind": "node",
            "nodeId": "B"
          },
          "requires": null,
          "reviewStepIds": [
            "8-select-B-none"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "優先値が最小の候補を選べました。",
          "incorrectFeedback": "候補リストにある値を比べましょう。"
        },
        {
          "kind": "choice",
          "id": "update-second",
          "prompt": "BからEへ進むとき、Eのコストはいくつに更新されますか？",
          "stepId": "10-relax-B-D",
          "choices": [
            {
              "id": "c1",
              "text": "4"
            },
            {
              "id": "c2",
              "text": "6"
            },
            {
              "id": "c3",
              "text": "9"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "11-relax-B-E"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        }
      ],
      "completion": {
        "stepId": "20-finish-F-none",
        "caption": "動きの確認問題が終わりました"
      }
    },
    "codeCheck": {
      "version": 1,
      "kind": "code-blank-check",
      "id": "dijkstra-code-check",
      "phase": 5,
      "code": {
        "id": "dijkstra-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def dijkstra(graph, start, goal):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "questions": [
        {
          "kind": "code-blank",
          "id": "select-priority",
          "prompt": "最小の優先値を持つ候補を選ぶコードを補ってください。",
          "stepId": "5-select-C-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "-distances[n]"
            },
            {
              "id": "c2",
              "text": "distances[n]"
            },
            {
              "id": "c3",
              "text": "0"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-C-A-for",
            "6-keep-C-A-candidate",
            "6-keep-C-A-condition"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "select-min",
          "blank": {
            "start": 46,
            "length": 12
          }
        },
        {
          "kind": "code-blank",
          "id": "relax-condition",
          "prompt": "新しいコストが小さい場合だけ更新する条件を選んでください。",
          "stepId": "10-relax-B-D-frontier",
          "choices": [
            {
              "id": "c1",
              "text": ">"
            },
            {
              "id": "c2",
              "text": "=="
            },
            {
              "id": "c3",
              "text": "<"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c3"
          },
          "requires": null,
          "reviewStepIds": [
            "11-relax-B-E-for",
            "11-relax-B-E-candidate",
            "11-relax-B-E-condition",
            "11-relax-B-E-distance",
            "11-relax-B-E-parent",
            "11-relax-B-E-frontier"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "relax-condition",
          "blank": {
            "start": 28,
            "length": 1
          }
        },
        {
          "kind": "code-blank",
          "id": "update-g",
          "prompt": "新しい移動コストを記録するコードを選んでください。",
          "stepId": "10-relax-B-D-frontier",
          "choices": [
            {
              "id": "c1",
              "text": "weight"
            },
            {
              "id": "c2",
              "text": "new_distance"
            },
            {
              "id": "c3",
              "text": "distances[node]"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "11-relax-B-E-for",
            "11-relax-B-E-candidate",
            "11-relax-B-E-condition",
            "11-relax-B-E-distance",
            "11-relax-B-E-parent",
            "11-relax-B-E-frontier"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "update-distance",
          "blank": {
            "start": 38,
            "length": 12
          }
        },
        {
          "kind": "code-blank",
          "id": "parent",
          "prompt": "直前に通った場所を記録するコードを選んでください。",
          "stepId": "11-relax-B-E-frontier",
          "choices": [
            {
              "id": "c1",
              "text": "= neighbor"
            },
            {
              "id": "c2",
              "text": "= goal"
            },
            {
              "id": "c3",
              "text": "= node"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c3"
          },
          "requires": null,
          "reviewStepIds": [
            "12-select-D-none-while",
            "12-select-D-none-select",
            "12-select-D-none-remove",
            "12-select-D-none-goal-check"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "update-parent",
          "blank": {
            "start": 33,
            "length": 6
          }
        },
        {
          "kind": "code-blank",
          "id": "goal",
          "prompt": "ゴールを選んだときに探索を終える条件を選んでください。",
          "stepId": "19-select-F-none-remove",
          "choices": [
            {
              "id": "c1",
              "text": "node == goal"
            },
            {
              "id": "c2",
              "text": "node == start"
            },
            {
              "id": "c3",
              "text": "not candidates"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "20-finish-F-none-goal-check",
            "20-finish-F-none-path-start",
            "20-finish-F-none-loop-D",
            "20-finish-F-none-insert-D",
            "20-finish-F-none-loop-B",
            "20-finish-F-none-insert-B",
            "20-finish-F-none-loop-A",
            "20-finish-F-none-insert-A",
            "20-finish-F-none-loop-end",
            "20-finish-F-none-return"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "goal-check",
          "blank": {
            "start": 11,
            "length": 12
          }
        }
      ]
    },
    "consolidation": {
      "version": 1,
      "kind": "diagnostic-check",
      "id": "dijkstra-consolidation",
      "phase": 6,
      "code": {
        "id": "dijkstra-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def dijkstra(graph, start, goal):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "questions": [
        {
          "kind": "choice",
          "id": "transfer-cost",
          "prompt": "この別のグラフでSからTまでの最小コストはいくつですか？",
          "stepId": "5-select-C-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "7"
            },
            {
              "id": "c2",
              "text": "10"
            },
            {
              "id": "c3",
              "text": "12"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-C-A-for",
            "6-keep-C-A-candidate",
            "6-keep-C-A-condition"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "scene": {
            "kind": "weighted-transfer",
            "edges": [
              [
                "S",
                "X",
                8
              ],
              [
                "S",
                "Y",
                2
              ],
              [
                "Y",
                "X",
                2
              ],
              [
                "X",
                "T",
                3
              ],
              [
                "Y",
                "T",
                10
              ]
            ],
            "start": "S",
            "goal": "T",
            "heuristic": null
          }
        },
        {
          "kind": "choice",
          "id": "transfer-update",
          "prompt": "Yを経由するとXへのコスト8は何に更新されますか？",
          "stepId": "5-select-C-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "2"
            },
            {
              "id": "c2",
              "text": "4"
            },
            {
              "id": "c3",
              "text": "8"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-C-A-for",
            "6-keep-C-A-candidate",
            "6-keep-C-A-condition"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "scene": {
            "kind": "weighted-transfer",
            "edges": [
              [
                "S",
                "X",
                8
              ],
              [
                "S",
                "Y",
                2
              ],
              [
                "Y",
                "X",
                2
              ],
              [
                "X",
                "T",
                3
              ],
              [
                "Y",
                "T",
                10
              ]
            ],
            "start": "S",
            "goal": "T",
            "heuristic": null
          }
        },
        {
          "kind": "choice",
          "id": "unreachable",
          "prompt": "ゴールを選べないまま候補が空になったら、どう判断しますか？",
          "stepId": "20-finish-F-none-return",
          "choices": [
            {
              "id": "c1",
              "text": "到達不能"
            },
            {
              "id": "c2",
              "text": "最後の場所がゴール"
            },
            {
              "id": "c3",
              "text": "コスト0"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "20-finish-F-none-goal-check",
            "20-finish-F-none-path-start",
            "20-finish-F-none-loop-D",
            "20-finish-F-none-insert-D",
            "20-finish-F-none-loop-B",
            "20-finish-F-none-insert-B",
            "20-finish-F-none-loop-A",
            "20-finish-F-none-insert-A",
            "20-finish-F-none-loop-end",
            "20-finish-F-none-return"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "kind": "choice",
          "id": "nonnegative",
          "prompt": "ダイクストラ法で最短を保証するために必要な辺コストの条件は？",
          "stepId": "5-select-C-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "すべて同じ"
            },
            {
              "id": "c2",
              "text": "すべて非負"
            },
            {
              "id": "c3",
              "text": "すべて負"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-C-A-for",
            "6-keep-C-A-candidate",
            "6-keep-C-A-condition"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "kind": "parsons",
          "id": "code-order",
          "prompt": "候補の選択から隣の更新まで、コードを正しい順番に並べてください。",
          "stepId": "5-select-C-none-goal-check",
          "lineIds": [
            "init-parent",
            "define-function",
            "init-distance",
            "init-frontier",
            "reconstruct",
            "select-min",
            "while-frontier",
            "goal-check",
            "path-loop",
            "remove",
            "path-start",
            "update-parent",
            "candidate",
            "return-path",
            "for-neighbor",
            "add-frontier",
            "relax-condition",
            "unreachable",
            "update-distance"
          ],
          "correctAnswer": {
            "kind": "order",
            "lineIds": [
              "define-function",
              "init-distance",
              "init-parent",
              "init-frontier",
              "while-frontier",
              "select-min",
              "remove",
              "goal-check",
              "path-start",
              "path-loop",
              "reconstruct",
              "return-path",
              "for-neighbor",
              "candidate",
              "relax-condition",
              "update-distance",
              "update-parent",
              "add-frontier",
              "unreachable"
            ]
          },
          "fixedLineIds": [
            "define-function",
            "while-frontier",
            "return-path"
          ],
          "requires": null,
          "reviewStepIds": [
            "5-select-C-none-while",
            "5-select-C-none-select",
            "5-select-C-none-remove",
            "5-select-C-none-goal-check",
            "10-relax-B-D-for",
            "10-relax-B-D-candidate",
            "10-relax-B-D-condition",
            "10-relax-B-D-distance",
            "10-relax-B-D-parent",
            "10-relax-B-D-frontier"
          ],
          "tags": [
            "flow"
          ],
          "correctFeedback": "探索の順番を正しく組み立てられました。",
          "incorrectFeedback": "候補選択、終了判定、隣の更新の順で考えましょう。",
          "interchangeableLineGroups": [
            [
              "init-distance",
              "init-parent",
              "init-frontier"
            ]
          ],
          "instruction": "色の薄い行は固定されています。残りの行をドラッグ、または↑↓ボタンで並び替える"
        }
      ]
    },
    "code": {
      "id": "dijkstra-v1",
      "version": 1,
      "language": "python",
      "lines": [
        {
          "id": "define-function",
          "text": "def dijkstra(graph, start, goal):"
        },
        {
          "id": "init-distance",
          "text": "    distances = {start: 0}"
        },
        {
          "id": "init-parent",
          "text": "    parent = {}"
        },
        {
          "id": "init-frontier",
          "text": "    candidates = {start}"
        },
        {
          "id": "while-frontier",
          "text": "    while candidates:"
        },
        {
          "id": "select-min",
          "text": "        node = min(candidates, key=lambda n: (distances[n], n))"
        },
        {
          "id": "remove",
          "text": "        candidates.remove(node)"
        },
        {
          "id": "goal-check",
          "text": "        if node == goal:"
        },
        {
          "id": "path-start",
          "text": "            path = [node]"
        },
        {
          "id": "path-loop",
          "text": "            while path[0] != start:"
        },
        {
          "id": "reconstruct",
          "text": "                path.insert(0, parent[path[0]])"
        },
        {
          "id": "return-path",
          "text": "            return (distances[node], path)"
        },
        {
          "id": "for-neighbor",
          "text": "        for neighbor, weight in graph[node]:"
        },
        {
          "id": "candidate",
          "text": "            new_distance = distances[node] + weight"
        },
        {
          "id": "relax-condition",
          "text": "            if new_distance < distances.get(neighbor, float('inf')):"
        },
        {
          "id": "update-distance",
          "text": "                distances[neighbor] = new_distance"
        },
        {
          "id": "update-parent",
          "text": "                parent[neighbor] = node"
        },
        {
          "id": "add-frontier",
          "text": "                candidates.add(neighbor)"
        },
        {
          "id": "unreachable",
          "text": "    return (None, [])"
        }
      ]
    }
  },
  "astar": {
    "courseId": "course-algorithm-astar-v1",
    "title": "A*探索",
    "intro": "ゴールまでの推定コストを利用し、最短経路を求めるA*探索を学びます。",
    "phases": [
      {
        "phase": 1,
        "id": "astar-motivation",
        "shortName": "導入",
        "formalName": "導入",
        "transitionOut": "bridge"
      },
      {
        "phase": 2,
        "id": "astar-execution",
        "shortName": "動きの説明",
        "formalName": "動きの説明",
        "transitionOut": "bridge",
        "bridge": "候補を選ぶ順番と移動コストの更新を追ってみましょう。",
        "cardRarity": "RARE"
      },
      {
        "phase": 3,
        "id": "astar-check",
        "shortName": "動きの確認",
        "formalName": "動きの確認問題",
        "transitionOut": "result",
        "bridge": "図を見て、次の操作と更新後のコストを確かめましょう。",
        "result": {
          "heading": "動きの確認問題が終わりました"
        }
      },
      {
        "phase": 4,
        "id": "astar-code-mapping",
        "shortName": "動きとコード",
        "formalName": "動きとコードの対応",
        "transitionOut": "bridge",
        "bridge": "今の動きがコードでどう表現されるか見てみましょう。"
      },
      {
        "phase": 5,
        "id": "astar-code-check",
        "shortName": "コードの確認",
        "formalName": "コードの確認問題",
        "transitionOut": "result",
        "bridge": "コードの空欄を埋めて、各処理の役割を確かめましょう。",
        "cardRarity": "COMMON",
        "result": {
          "heading": "コードの確認問題が終わりました"
        }
      },
      {
        "phase": 6,
        "id": "astar-consolidation",
        "shortName": "応用問題",
        "formalName": "応用問題",
        "transitionOut": "result",
        "bridge": "異なる地図や境界ケースで考え方を使ってみましょう。",
        "result": {
          "heading": "応用問題が終わりました"
        }
      },
      {
        "phase": 7,
        "id": "astar-implementation",
        "shortName": "自分で実装",
        "formalName": "自分で実装",
        "transitionOut": "final",
        "bridge": "最後は最短経路を返すプログラムを自分で完成させましょう。",
        "cardRarity": "EPIC"
      }
    ],
    "motivation": {
      "version": 1,
      "kind": "step-sequence",
      "id": "astar-motivation",
      "phase": 1,
      "intervalMs": 3500,
      "steps": [
        {
          "id": "intro-1",
          "caption": "出発点AからゴールFへ、無駄なく最短経路を見つけるにはどうすればいいでしょう？",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "introStage": 1,
              "introPath": []
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "intro-2",
          "caption": "各地点には、ゴールまであとどれくらいかかるかの見積もりが用意されています。この見積もりを推定コストといい、h と書きます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "introStage": 2,
              "introPath": []
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "intro-3",
          "caption": "Bは、ここまでの移動コストが2、推定コスト h が4。合計 f は、移動コストと推定コストを足した6です。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "introStage": 3,
              "introPath": []
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "intro-4",
          "caption": "Cの合計 f は8です。移動コストだけならCの方が小さいのに、合計 f が小さいBを先に選べます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "introStage": 4,
              "introPath": []
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "intro-5",
          "caption": "このように、合計 f（移動コスト＋推定コスト h）が小さい地点から調べる方法をA*探索と呼びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "introStage": 5,
              "introPath": []
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        }
      ]
    },
    "execution": {
      "version": 1,
      "kind": "step-sequence",
      "id": "astar-execution",
      "phase": 2,
      "intervalMs": 3500,
      "steps": [
        {
          "id": "1-init-start-none",
          "caption": "出発点Aまでの移動コストを0として、候補に追加します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          }
        },
        {
          "id": "2-select-A-none",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のA（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "3-relax-A-B",
          "caption": "Aを経由するとBへのコストが2になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          }
        },
        {
          "id": "4-relax-A-C",
          "caption": "Aを経由するとCへのコストが1になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          }
        },
        {
          "id": "5-select-B-none",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のB（6）を選びます。",
          "prediction": {
            "prompt": "候補の中で、次に選ばれるのは、どれ？",
            "choices": [
              {
                "id": "c",
                "text": "C（合計8）"
              },
              {
                "id": "b",
                "text": "B（合計6）"
              }
            ],
            "correctChoiceId": "b"
          },
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "6-keep-B-A",
          "caption": "Bを経由するとAへのコストは4となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          }
        },
        {
          "id": "7-relax-B-D",
          "caption": "Bを経由するとDへのコストが4になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          }
        },
        {
          "id": "8-relax-B-E",
          "caption": "Bを経由するとEへのコストが4になるので、距離と前の場所を更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "D",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          }
        },
        {
          "id": "9-select-D-none",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のD（6）を選びます。",
          "prediction": {
            "prompt": "候補の中で、次に選ばれるのは、どれ？",
            "choices": [
              {
                "id": "c",
                "text": "C（合計8）"
              },
              {
                "id": "d",
                "text": "D（合計6）"
              },
              {
                "id": "e",
                "text": "E（合計8）"
              }
            ],
            "correctChoiceId": "d"
          },
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "10-keep-D-B",
          "caption": "Dを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          }
        },
        {
          "id": "11-relax-D-F",
          "caption": "Dを経由するとFへのコストが6になるので、距離と前の場所を更新します。",
          "prediction": {
            "prompt": "Dを経由すると、Fのコストはどうなる？",
            "choices": [
              {
                "id": "to-6",
                "text": "6になる"
              },
              {
                "id": "to-8",
                "text": "8になる"
              },
              {
                "id": "stay",
                "text": "決まらないまま"
              }
            ],
            "correctChoiceId": "to-6"
          },
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "F",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          }
        },
        {
          "id": "12-select-F-none",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のF（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          }
        },
        {
          "id": "13-finish-F-none",
          "caption": "ゴールFから前の場所をたどると、最短経路A→B→D→F（コスト6）が分かります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              }
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          }
        }
      ]
    },
    "mapping": {
      "version": 1,
      "kind": "step-sequence",
      "id": "astar-code-mapping",
      "phase": 4,
      "intervalMs": 3500,
      "code": {
        "id": "astar-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def astar(graph, start, goal, h):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n] + h[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "steps": [
        {
          "id": "1-init-start-none-define",
          "caption": "出発点とゴール、各地点の推定コストを受け取り、最短経路を返す関数を用意します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "define-function"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": null,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "define-function"
          ]
        },
        {
          "id": "1-init-start-none-distance",
          "caption": "出発点Aまでの移動コストを0として記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "init-distance"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-distance"
          ]
        },
        {
          "id": "1-init-start-none-parent",
          "caption": "各地点の前の場所を記録する表を用意します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "init-parent"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-parent"
          ]
        },
        {
          "id": "1-init-start-none-frontier",
          "caption": "出発点Aを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "init-frontier"
              ]
            },
            "state": {
              "operation": "init",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "init-frontier"
          ]
        },
        {
          "id": "2-select-A-none-while",
          "caption": "候補にAが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "2-select-A-none-select",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のA（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [
                "A"
              ],
              "selected": []
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "2-select-A-none-remove",
          "caption": "Aを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "2-select-A-none-goal-check",
          "caption": "Aはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "A",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "3-relax-A-B-for",
          "caption": "Aの隣のBを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "3-relax-A-B-candidate",
          "caption": "Aを経由すると、Bまでのコストは0+2=2になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "3-relax-A-B-condition",
          "caption": "Bのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": null,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "3-relax-A-B-distance",
          "caption": "Bの移動コストを2に更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {},
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "3-relax-A-B-parent",
          "caption": "Bの前の場所をAと記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "3-relax-A-B-frontier",
          "caption": "Bを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "B",
              "candidate": 2,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "4-relax-A-C-for",
          "caption": "Aの隣のCを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "4-relax-A-C-candidate",
          "caption": "Aを経由すると、Cまでのコストは0+1=1になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "4-relax-A-C-condition",
          "caption": "Cのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": null,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "4-relax-A-C-distance",
          "caption": "Cの移動コストを1に更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "4-relax-A-C-parent",
          "caption": "Cの前の場所をAと記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "4-relax-A-C-frontier",
          "caption": "Cを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "A",
              "to": "C",
              "candidate": 1,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": [
              {
                "from": "A",
                "to": "C"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "5-select-B-none-while",
          "caption": "候補にB、Cが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "5-select-B-none-select",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のB（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "B",
                "C"
              ],
              "selected": [
                "A"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "5-select-B-none-remove",
          "caption": "Bを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "5-select-B-none-goal-check",
          "caption": "Bはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "B",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "6-keep-B-A-for",
          "caption": "Bの隣のAを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "6-keep-B-A-candidate",
          "caption": "Bを経由すると、Aまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "6-keep-B-A-condition",
          "caption": "Bを経由するとAへのコストは4となり、記録済みのコスト0より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "B",
              "to": "A",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "A"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "7-relax-B-D-for",
          "caption": "Bの隣のDを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "7-relax-B-D-candidate",
          "caption": "Bを経由すると、Dまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "7-relax-B-D-condition",
          "caption": "Dのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": null,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "7-relax-B-D-distance",
          "caption": "Dの移動コストを4に更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "7-relax-B-D-parent",
          "caption": "Dの前の場所をBと記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "7-relax-B-D-frontier",
          "caption": "Dを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "D",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "D"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "8-relax-B-E-for",
          "caption": "Bの隣のEを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "8-relax-B-E-candidate",
          "caption": "Bを経由すると、Eまでのコストは2+2=4になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "8-relax-B-E-condition",
          "caption": "Eのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": null,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "8-relax-B-E-distance",
          "caption": "Eの移動コストを4に更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "8-relax-B-E-parent",
          "caption": "Eの前の場所をBと記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "D",
                "C"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "8-relax-B-E-frontier",
          "caption": "Eを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "B",
              "to": "E",
              "candidate": 4,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "D",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": [
              {
                "from": "B",
                "to": "E"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "9-select-D-none-while",
          "caption": "候補にD、C、Eが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "D",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "9-select-D-none-select",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のD（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "D",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "9-select-D-none-remove",
          "caption": "Dを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "9-select-D-none-goal-check",
          "caption": "Dはゴールではないので、隣の場所を調べます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "select",
              "from": "D",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "10-keep-D-B-for",
          "caption": "Dの隣のBを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "10-keep-D-B-candidate",
          "caption": "Dを経由すると、Bまでのコストは4+2=6になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "10-keep-D-B-condition",
          "caption": "Dを経由するとBへのコストは6となり、記録済みのコスト2より小さくないので更新しません。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "keep",
              "from": "D",
              "to": "B",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "B"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "11-relax-D-F-for",
          "caption": "Dの隣のFを取り出して確認します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "for-neighbor"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "for-neighbor"
          ]
        },
        {
          "id": "11-relax-D-F-candidate",
          "caption": "Dを経由すると、Fまでのコストは4+2=6になります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "candidate"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "candidate"
          ]
        },
        {
          "id": "11-relax-D-F-condition",
          "caption": "Fのコストはまだ記録されていないので、更新できます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "relax-condition"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": null
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "relax-condition"
          ]
        },
        {
          "id": "11-relax-D-F-distance",
          "caption": "Fの移動コストを6に更新します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-distance"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "update-distance"
          ]
        },
        {
          "id": "11-relax-D-F-parent",
          "caption": "Fの前の場所をDと記録します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "update-parent"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "update-parent"
          ]
        },
        {
          "id": "11-relax-D-F-frontier",
          "caption": "Fを候補に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "add-frontier"
              ]
            },
            "state": {
              "operation": "relax",
              "from": "D",
              "to": "F",
              "candidate": 6,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "F",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": [
              {
                "from": "D",
                "to": "F"
              }
            ]
          },
          "codeFocus": [
            "add-frontier"
          ]
        },
        {
          "id": "12-select-F-none-while",
          "caption": "候補にF、C、Eが残っているので、処理を続けます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "while-frontier"
              ]
            },
            "state": {
              "operation": "select",
              "from": null,
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "F",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "while-frontier"
          ]
        },
        {
          "id": "12-select-F-none-select",
          "caption": "候補の中で移動コストと残りの推定コストの合計が最小のF（6）を選びます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "select-min"
              ]
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "F",
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "select-min"
          ]
        },
        {
          "id": "12-select-F-none-remove",
          "caption": "Fを候補から取り出し、移動コストを確定します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "remove"
              ]
            },
            "state": {
              "operation": "select",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "remove"
          ]
        },
        {
          "id": "13-finish-F-none-goal-check",
          "caption": "Fはゴールなので、最短経路をたどります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "goal-check"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "goal-check"
          ]
        },
        {
          "id": "13-finish-F-none-path-start",
          "caption": "経路の最後に、ゴールFを置きます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "path-start"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-start"
          ]
        },
        {
          "id": "13-finish-F-none-loop-D",
          "caption": "経路の先頭のFは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "13-finish-F-none-insert-D",
          "caption": "Fの前の場所Dを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "13-finish-F-none-loop-B",
          "caption": "経路の先頭のDは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "13-finish-F-none-insert-B",
          "caption": "Dの前の場所Bを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "13-finish-F-none-loop-A",
          "caption": "経路の先頭のBは出発点ではないので、前の場所をたどります。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "13-finish-F-none-insert-A",
          "caption": "Bの前の場所Aを、経路の先頭に入れます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "reconstruct"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "reconstruct"
          ]
        },
        {
          "id": "13-finish-F-none-loop-end",
          "caption": "経路の先頭が出発点Aになったので、たどるのを終えます。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "path-loop"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "path-loop"
          ]
        },
        {
          "id": "13-finish-F-none-return",
          "caption": "最短経路A→B→D→F（コスト6）を返します。",
          "canvas": {
            "data": {
              "mode": "astar",
              "graph": {
                "nodes": [
                  {
                    "id": "A",
                    "x": 0,
                    "y": 0
                  },
                  {
                    "id": "B",
                    "x": 2,
                    "y": 0
                  },
                  {
                    "id": "C",
                    "x": 0,
                    "y": 1
                  },
                  {
                    "id": "D",
                    "x": 4,
                    "y": 0
                  },
                  {
                    "id": "E",
                    "x": 3,
                    "y": 1
                  },
                  {
                    "id": "F",
                    "x": 6,
                    "y": 0
                  }
                ],
                "edges": [
                  {
                    "from": "A",
                    "to": "B",
                    "weight": 2
                  },
                  {
                    "from": "A",
                    "to": "C",
                    "weight": 1
                  },
                  {
                    "from": "B",
                    "to": "D",
                    "weight": 2
                  },
                  {
                    "from": "B",
                    "to": "E",
                    "weight": 2
                  },
                  {
                    "from": "C",
                    "to": "E",
                    "weight": 5
                  },
                  {
                    "from": "D",
                    "to": "F",
                    "weight": 2
                  },
                  {
                    "from": "E",
                    "to": "F",
                    "weight": 5
                  }
                ]
              },
              "heuristic": {
                "A": 6,
                "B": 4,
                "C": 7,
                "D": 2,
                "E": 4,
                "F": 0
              },
              "codeFocus": [
                "return-path"
              ]
            },
            "state": {
              "operation": "finish",
              "from": "F",
              "to": null,
              "candidate": null,
              "distances": {
                "A": 0,
                "B": 2,
                "C": 1,
                "D": 4,
                "E": 4,
                "F": 6
              },
              "predecessors": {
                "B": "A",
                "C": "A",
                "D": "B",
                "E": "B",
                "F": "D"
              },
              "frontier": [
                "C",
                "E"
              ],
              "selected": [
                "A",
                "B",
                "D",
                "F"
              ]
            },
            "highlights": []
          },
          "codeFocus": [
            "return-path"
          ]
        }
      ]
    },
    "check": {
      "version": 1,
      "kind": "concept-check",
      "id": "astar-check",
      "phase": 3,
      "questions": [
        {
          "id": "next-first",
          "prompt": "次に選ぶ場所をタップしてください。",
          "stepId": "4-relax-A-C",
          "nodeIds": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "allowNone": false,
          "correctAnswer": {
            "kind": "node",
            "nodeId": "B"
          },
          "requires": null,
          "reviewStepIds": [
            "5-select-B-none"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "優先値が最小の候補を選べました。",
          "incorrectFeedback": "候補リストにある値を比べましょう。"
        },
        {
          "kind": "choice",
          "id": "update-first",
          "prompt": "BからDへ進むときの合計f（移動コスト＋推定コスト）はいくつになりますか？",
          "stepId": "5-select-B-none",
          "choices": [
            {
              "id": "c1",
              "text": "4"
            },
            {
              "id": "c2",
              "text": "6"
            },
            {
              "id": "c3",
              "text": "8"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-B-A"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "id": "next-second",
          "prompt": "隣を調べ終えたあと、次に選ぶ場所はどれですか？",
          "stepId": "8-relax-B-E",
          "nodeIds": [
            "A",
            "B",
            "C",
            "D",
            "E",
            "F"
          ],
          "allowNone": false,
          "correctAnswer": {
            "kind": "node",
            "nodeId": "D"
          },
          "requires": null,
          "reviewStepIds": [
            "9-select-D-none"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "優先値が最小の候補を選べました。",
          "incorrectFeedback": "候補リストにある値を比べましょう。"
        },
        {
          "kind": "choice",
          "id": "update-second",
          "prompt": "DからFへ進むときに記録する移動コストは？",
          "stepId": "9-select-D-none",
          "choices": [
            {
              "id": "c1",
              "text": "4"
            },
            {
              "id": "c2",
              "text": "6"
            },
            {
              "id": "c3",
              "text": "9"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "10-keep-D-B"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        }
      ],
      "completion": {
        "stepId": "13-finish-F-none",
        "caption": "動きの確認問題が終わりました"
      }
    },
    "codeCheck": {
      "version": 1,
      "kind": "code-blank-check",
      "id": "astar-code-check",
      "phase": 5,
      "code": {
        "id": "astar-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def astar(graph, start, goal, h):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n] + h[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "questions": [
        {
          "kind": "code-blank",
          "id": "select-priority",
          "prompt": "最小の優先値を持つ候補を選ぶコードを補ってください。",
          "stepId": "5-select-B-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "h[n]"
            },
            {
              "id": "c2",
              "text": "distances[n] + h[n]"
            },
            {
              "id": "c3",
              "text": "distances[n]"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-B-A-for",
            "6-keep-B-A-candidate",
            "6-keep-B-A-condition"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "select-min",
          "blank": {
            "start": 46,
            "length": 19
          }
        },
        {
          "kind": "code-blank",
          "id": "relax-condition",
          "prompt": "新しいコストが小さい場合だけ更新する条件を選んでください。",
          "stepId": "7-relax-B-D-frontier",
          "choices": [
            {
              "id": "c1",
              "text": ">"
            },
            {
              "id": "c2",
              "text": "=="
            },
            {
              "id": "c3",
              "text": "<"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c3"
          },
          "requires": null,
          "reviewStepIds": [
            "8-relax-B-E-for",
            "8-relax-B-E-candidate",
            "8-relax-B-E-condition",
            "8-relax-B-E-distance",
            "8-relax-B-E-parent",
            "8-relax-B-E-frontier"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "relax-condition",
          "blank": {
            "start": 28,
            "length": 1
          }
        },
        {
          "kind": "code-blank",
          "id": "update-g",
          "prompt": "新しい移動コストを記録するコードを選んでください。",
          "stepId": "7-relax-B-D-frontier",
          "choices": [
            {
              "id": "c1",
              "text": "weight"
            },
            {
              "id": "c2",
              "text": "new_distance"
            },
            {
              "id": "c3",
              "text": "distances[node]"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "8-relax-B-E-for",
            "8-relax-B-E-candidate",
            "8-relax-B-E-condition",
            "8-relax-B-E-distance",
            "8-relax-B-E-parent",
            "8-relax-B-E-frontier"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "update-distance",
          "blank": {
            "start": 38,
            "length": 12
          }
        },
        {
          "kind": "code-blank",
          "id": "parent",
          "prompt": "直前に通った場所を記録するコードを選んでください。",
          "stepId": "7-relax-B-D-frontier",
          "choices": [
            {
              "id": "c1",
              "text": "= neighbor"
            },
            {
              "id": "c2",
              "text": "= goal"
            },
            {
              "id": "c3",
              "text": "= node"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c3"
          },
          "requires": null,
          "reviewStepIds": [
            "8-relax-B-E-for",
            "8-relax-B-E-candidate",
            "8-relax-B-E-condition",
            "8-relax-B-E-distance",
            "8-relax-B-E-parent",
            "8-relax-B-E-frontier"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "update-parent",
          "blank": {
            "start": 33,
            "length": 6
          }
        },
        {
          "kind": "code-blank",
          "id": "goal",
          "prompt": "ゴールを選んだときに探索を終える条件を選んでください。",
          "stepId": "12-select-F-none-remove",
          "choices": [
            {
              "id": "c1",
              "text": "node == goal"
            },
            {
              "id": "c2",
              "text": "node == start"
            },
            {
              "id": "c3",
              "text": "not candidates"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "13-finish-F-none-goal-check",
            "13-finish-F-none-path-start",
            "13-finish-F-none-loop-D",
            "13-finish-F-none-insert-D",
            "13-finish-F-none-loop-B",
            "13-finish-F-none-insert-B",
            "13-finish-F-none-loop-A",
            "13-finish-F-none-insert-A",
            "13-finish-F-none-loop-end",
            "13-finish-F-none-return"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "lineId": "goal-check",
          "blank": {
            "start": 11,
            "length": 12
          }
        }
      ]
    },
    "consolidation": {
      "version": 1,
      "kind": "diagnostic-check",
      "id": "astar-consolidation",
      "phase": 6,
      "code": {
        "id": "astar-v1",
        "version": 1,
        "language": "python",
        "lines": [
          {
            "id": "define-function",
            "text": "def astar(graph, start, goal, h):"
          },
          {
            "id": "init-distance",
            "text": "    distances = {start: 0}"
          },
          {
            "id": "init-parent",
            "text": "    parent = {}"
          },
          {
            "id": "init-frontier",
            "text": "    candidates = {start}"
          },
          {
            "id": "while-frontier",
            "text": "    while candidates:"
          },
          {
            "id": "select-min",
            "text": "        node = min(candidates, key=lambda n: (distances[n] + h[n], n))"
          },
          {
            "id": "remove",
            "text": "        candidates.remove(node)"
          },
          {
            "id": "goal-check",
            "text": "        if node == goal:"
          },
          {
            "id": "path-start",
            "text": "            path = [node]"
          },
          {
            "id": "path-loop",
            "text": "            while path[0] != start:"
          },
          {
            "id": "reconstruct",
            "text": "                path.insert(0, parent[path[0]])"
          },
          {
            "id": "return-path",
            "text": "            return (distances[node], path)"
          },
          {
            "id": "for-neighbor",
            "text": "        for neighbor, weight in graph[node]:"
          },
          {
            "id": "candidate",
            "text": "            new_distance = distances[node] + weight"
          },
          {
            "id": "relax-condition",
            "text": "            if new_distance < distances.get(neighbor, float('inf')):"
          },
          {
            "id": "update-distance",
            "text": "                distances[neighbor] = new_distance"
          },
          {
            "id": "update-parent",
            "text": "                parent[neighbor] = node"
          },
          {
            "id": "add-frontier",
            "text": "                candidates.add(neighbor)"
          },
          {
            "id": "unreachable",
            "text": "    return (None, [])"
          }
        ]
      },
      "questions": [
        {
          "kind": "choice",
          "id": "transfer-cost",
          "prompt": "この別のグラフでSからTまでの最小コストはいくつですか？",
          "stepId": "5-select-B-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "7"
            },
            {
              "id": "c2",
              "text": "10"
            },
            {
              "id": "c3",
              "text": "12"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-B-A-for",
            "6-keep-B-A-candidate",
            "6-keep-B-A-condition"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "scene": {
            "kind": "weighted-transfer",
            "edges": [
              [
                "S",
                "X",
                8
              ],
              [
                "S",
                "Y",
                2
              ],
              [
                "Y",
                "X",
                2
              ],
              [
                "X",
                "T",
                3
              ],
              [
                "Y",
                "T",
                10
              ]
            ],
            "start": "S",
            "goal": "T",
            "heuristic": {
              "S": 4,
              "X": 2,
              "Y": 3,
              "T": 0
            }
          }
        },
        {
          "kind": "choice",
          "id": "transfer-update",
          "prompt": "Yを経由するとXへのコスト8は何に更新されますか？",
          "stepId": "5-select-B-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "2"
            },
            {
              "id": "c2",
              "text": "4"
            },
            {
              "id": "c3",
              "text": "8"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-B-A-for",
            "6-keep-B-A-candidate",
            "6-keep-B-A-condition"
          ],
          "tags": [
            "relaxation"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。",
          "scene": {
            "kind": "weighted-transfer",
            "edges": [
              [
                "S",
                "X",
                8
              ],
              [
                "S",
                "Y",
                2
              ],
              [
                "Y",
                "X",
                2
              ],
              [
                "X",
                "T",
                3
              ],
              [
                "Y",
                "T",
                10
              ]
            ],
            "start": "S",
            "goal": "T",
            "heuristic": {
              "S": 4,
              "X": 2,
              "Y": 3,
              "T": 0
            }
          }
        },
        {
          "kind": "choice",
          "id": "unreachable",
          "prompt": "ゴールを選べないまま候補が空になったら、どう判断しますか？",
          "stepId": "13-finish-F-none-return",
          "choices": [
            {
              "id": "c1",
              "text": "到達不能"
            },
            {
              "id": "c2",
              "text": "最後の場所がゴール"
            },
            {
              "id": "c3",
              "text": "コスト0"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c1"
          },
          "requires": null,
          "reviewStepIds": [
            "13-finish-F-none-goal-check",
            "13-finish-F-none-path-start",
            "13-finish-F-none-loop-D",
            "13-finish-F-none-insert-D",
            "13-finish-F-none-loop-B",
            "13-finish-F-none-insert-B",
            "13-finish-F-none-loop-A",
            "13-finish-F-none-insert-A",
            "13-finish-F-none-loop-end",
            "13-finish-F-none-return"
          ],
          "tags": [
            "path"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "kind": "choice",
          "id": "zero-heuristic",
          "prompt": "すべての地点でhが0なら、候補はどのような順番で選ばれますか？",
          "stepId": "5-select-B-none-goal-check",
          "choices": [
            {
              "id": "c1",
              "text": "推定コストhの小さい順"
            },
            {
              "id": "c2",
              "text": "移動コストの小さい順"
            },
            {
              "id": "c3",
              "text": "候補に入った順"
            }
          ],
          "correctAnswer": {
            "kind": "choice",
            "choiceId": "c2"
          },
          "requires": null,
          "reviewStepIds": [
            "6-keep-B-A-for",
            "6-keep-B-A-candidate",
            "6-keep-B-A-condition"
          ],
          "tags": [
            "priority"
          ],
          "correctFeedback": "その判断で合っています。",
          "incorrectFeedback": "候補の値と更新条件をもう一度確認してみましょう。"
        },
        {
          "kind": "parsons",
          "id": "code-order",
          "prompt": "候補の選択から隣の更新まで、コードを正しい順番に並べてください。",
          "stepId": "5-select-B-none-goal-check",
          "lineIds": [
            "init-parent",
            "define-function",
            "init-distance",
            "init-frontier",
            "reconstruct",
            "select-min",
            "while-frontier",
            "goal-check",
            "path-loop",
            "remove",
            "path-start",
            "update-parent",
            "candidate",
            "return-path",
            "for-neighbor",
            "add-frontier",
            "relax-condition",
            "unreachable",
            "update-distance"
          ],
          "correctAnswer": {
            "kind": "order",
            "lineIds": [
              "define-function",
              "init-distance",
              "init-parent",
              "init-frontier",
              "while-frontier",
              "select-min",
              "remove",
              "goal-check",
              "path-start",
              "path-loop",
              "reconstruct",
              "return-path",
              "for-neighbor",
              "candidate",
              "relax-condition",
              "update-distance",
              "update-parent",
              "add-frontier",
              "unreachable"
            ]
          },
          "fixedLineIds": [
            "define-function",
            "while-frontier",
            "return-path"
          ],
          "requires": null,
          "reviewStepIds": [
            "5-select-B-none-while",
            "5-select-B-none-select",
            "5-select-B-none-remove",
            "5-select-B-none-goal-check",
            "7-relax-B-D-for",
            "7-relax-B-D-candidate",
            "7-relax-B-D-condition",
            "7-relax-B-D-distance",
            "7-relax-B-D-parent",
            "7-relax-B-D-frontier"
          ],
          "tags": [
            "flow"
          ],
          "correctFeedback": "探索の順番を正しく組み立てられました。",
          "incorrectFeedback": "候補選択、終了判定、隣の更新の順で考えましょう。",
          "interchangeableLineGroups": [
            [
              "init-distance",
              "init-parent",
              "init-frontier"
            ]
          ],
          "instruction": "色の薄い行は固定されています。残りの行をドラッグ、または↑↓ボタンで並び替える"
        }
      ]
    },
    "code": {
      "id": "astar-v1",
      "version": 1,
      "language": "python",
      "lines": [
        {
          "id": "define-function",
          "text": "def astar(graph, start, goal, h):"
        },
        {
          "id": "init-distance",
          "text": "    distances = {start: 0}"
        },
        {
          "id": "init-parent",
          "text": "    parent = {}"
        },
        {
          "id": "init-frontier",
          "text": "    candidates = {start}"
        },
        {
          "id": "while-frontier",
          "text": "    while candidates:"
        },
        {
          "id": "select-min",
          "text": "        node = min(candidates, key=lambda n: (distances[n] + h[n], n))"
        },
        {
          "id": "remove",
          "text": "        candidates.remove(node)"
        },
        {
          "id": "goal-check",
          "text": "        if node == goal:"
        },
        {
          "id": "path-start",
          "text": "            path = [node]"
        },
        {
          "id": "path-loop",
          "text": "            while path[0] != start:"
        },
        {
          "id": "reconstruct",
          "text": "                path.insert(0, parent[path[0]])"
        },
        {
          "id": "return-path",
          "text": "            return (distances[node], path)"
        },
        {
          "id": "for-neighbor",
          "text": "        for neighbor, weight in graph[node]:"
        },
        {
          "id": "candidate",
          "text": "            new_distance = distances[node] + weight"
        },
        {
          "id": "relax-condition",
          "text": "            if new_distance < distances.get(neighbor, float('inf')):"
        },
        {
          "id": "update-distance",
          "text": "                distances[neighbor] = new_distance"
        },
        {
          "id": "update-parent",
          "text": "                parent[neighbor] = node"
        },
        {
          "id": "add-frontier",
          "text": "                candidates.add(neighbor)"
        },
        {
          "id": "unreachable",
          "text": "    return (None, [])"
        }
      ]
    }
  }
} as const;
