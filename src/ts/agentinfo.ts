export type AgentInfo = {
    friendlyName: string;
    filename: string;
    animations: {
        join: Array<string>;
        chat: Array<string>;
        idle: Array<string>;
        leave: Array<string>;
        rest: Array<string>;
    }

}

export const Agents: Array<AgentInfo> = [
    {
        "friendlyName": "Clippy",
        "filename": "CLIPPIT.ACS",
        "animations": {
            "join": [
                "Greeting"
            ],
            "chat": [
                "Explain"
            ],
            "idle": [],
            "leave": [
                "GoodBye"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Courtney",
        "filename": "courtney.acs",
        "animations": {
            "join": [
                "Show",
                "Greet"
            ],
            "chat": [
                "GetAttentionMinor"
            ],
            "idle": [],
            "leave": [
                "Disappear"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Dot",
        "filename": "DOT.ACS",
        "animations": {
            "join": [
                "Greeting",
                "Show"
            ],
            "chat": [
                "Alert",
                "Show"
            ],
            "idle": [],
            "leave": [
                "Goodbye"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Earl",
        "filename": "earl.acs",
        "animations": {
            "join": [
                "Show",
                "Greet"
            ],
            "chat": [
                "LookUp"
            ],
            "idle": [],
            "leave": [
                "Disappear"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "F1",
        "filename": "F1.ACS",
        "animations": {
            "join": [
                "Show"
            ],
            "chat": [
                "Explain"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Genie",
        "filename": "Genie.acs",
        "animations": {
            "join": [
                "Show"
            ],
            "chat": [
                "Suggest",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "James",
        "filename": "James.acs",
        "animations": {
            "join": [
                "Show"
            ],
            "chat": [
                "Suggest",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Links",
        "filename": "Links.ACS",
        "animations": {
            "join": [
                "Greeting"
            ],
            "chat": [
                "GetAttention"
            ],
            "idle": [],
            "leave": [
                "GoodBye"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Merlin",
        "filename": "merlin.acs",
        "animations": {
            "join": [
                "Show"
            ],
            "chat": [
                "Explain",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Mother Nature",
        "filename": "Mother_NATURE.ACS",
        "animations": {
            "join": [
                "Greeting"
            ],
            "chat": [
                "Explain"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Office Logo",
        "filename": "Office_Logo.ACS",
        "animations": {
            "join": [
                "Greeting"
            ],
            "chat": [
                "Explain"
            ],
            "idle": [],
            "leave": [
                "Goodbye"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Peedy",
        "filename": "Peedy.acs",
        "animations": {
            "join": [
                "Show",
                "Greet",
                "RestPose"
            ],
            "chat": [
                "Thinking",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Question",
        "filename": "question_mark.acs",
        "animations": {
            "join": [
                "Welcome"
            ],
            "chat": [
                "Shimmer"
            ],
            "idle": [],
            "leave": [
                "Fade"
            ],
            "rest": [
                "Restpose"
            ]
        }
    },
    {
        "friendlyName": "Robby",
        "filename": "Robby.acs",
        "animations": {
            "join": [
                "Show",
                "Greet",
                "RestPose"
            ],
            "chat": [
                "Thinking",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Rocky",
        "filename": "ROCKY.ACS",
        "animations": {
            "join": [
                "Show"
            ],
            "chat": [
                "Alert"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Rover",
        "filename": "rover.acs",
        "animations": {
            "join": [
                "Show",
                "Greet",
                "RestPose"
            ],
            "chat": [
                "Thinking",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Victor",
        "filename": "Victor.acs",
        "animations": {
            "join": [
                "Show",
                "Greet",
                "RestPose"
            ],
            "chat": [
                "Thinking",
                "RestPose"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    },
    {
        "friendlyName": "Bonzi",
        "filename": "Bonzi.acs",
        "animations": {
            "join": [
                "Show",
                "Wave",
                "RestPose"
            ],
            "chat": [
                "Giggle"
            ],
            "idle": [],
            "leave": [
                "Hide"
            ],
            "rest": [
                "RestPose"
            ]
        }
    }
];
