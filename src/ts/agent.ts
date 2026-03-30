import { Agent } from '../../agentchat/msagent.js/src/agent.js';
import * as msagent from '../../agentchat/msagent.js/src/index.js';
import { AgentInfo, Agents } from './agentinfo.js';
import CollabVMClient from './protocol/CollabVMClient.js';
import { Rank } from './protocol/Permissions.js';
import { User } from './protocol/User.js';

type CvmAgent = {
    agentInfo: AgentInfo;
    agent: Agent;
    msgId: number;
    voice: SpeechSynthesisVoice|null;
}

export class AgentManager {
    private agents: Map<User, CvmAgent>;
    private container: HTMLElement;
    private voices: Array<SpeechSynthesisVoice> | null = null;
    chatEnabled: boolean = false;

    constructor(container: HTMLElement) {
        this.agents = new Map();
        this.container = container;
        if (window.speechSynthesis) {
            console.log('penis');
            let voices = window.speechSynthesis.getVoices().filter(v => v.lang.startsWith('en-'));
            if (voices.length > 0) {
                console.log('ballsack');
                this.voices = voices;
            }
        }
    }

    private getColor(rank: Rank) {
        switch (rank) {
            case Rank.Unregistered:
                return '#6b6b6b';
            case Rank.Registered:
                return '#000000';
            case Rank.Moderator:
                return '#00FF00';
            case Rank.Admin:
                return '#FF0000';
        }
    }

    private async doAnimation(cvmagent: CvmAgent, action: 'join' | 'chat' | 'idle' | 'leave' | 'rest') {
		for (let anim of cvmagent.agentInfo.animations[action]) {
			await cvmagent.agent.playAnimationByNamePromise(anim);
		}
	}

    private getByUsername(username: string): [User, CvmAgent] | [null,null] {
        for (let [user, cvmagent] of this.agents) {
            if (user.username === username) {
                return [user, cvmagent];
            }
        }
        return [null,null];
    }

    registerEvents(client: CollabVMClient) {
        client.on('adduser', async (user) => {
            if (this.agents.has(user)) {
                let cvmagent = this.agents.get(user);
                cvmagent?.agent.setUsername(user.username, this.getColor(user.rank));
            } else {
                // Pick a random agent
                let agentInfo = Agents[Math.floor(Math.random() * Agents.length)];
                // Initialize agent
                let agent = await msagent.agentCreateCharacterFromUrl(`agents/${agentInfo.filename}`);
                let cvmagent: CvmAgent = { 
                    agent,
                    agentInfo,
                    msgId: 0,
                    voice: null
                };
                if (this.voices) {
                    cvmagent.voice = this.voices[Math.floor(Math.random() * this.voices.length)];
                }
                this.agents.set(user, cvmagent);

                agent.setUsername(user.username, this.getColor(user.rank));
                agent.addToDom(this.container);
                agent.show()
                await this.doAnimation(cvmagent, 'join');
            }
        });

        client.on('rename', (oldUsername, newUsername, selfRename) => {
            let [user, cvmagent] = this.getByUsername(oldUsername)!;
            if (!cvmagent || !user) {
                return null;
            }
            cvmagent.agent.setUsername(newUsername, this.getColor(user.rank))
        });

        client.on('remuser', async (user) => {
            let cvmagent = this.agents.get(user);
            if (!cvmagent) {
                return;
            }
            this.agents.delete(user);
            await this.doAnimation(cvmagent, 'leave');
            cvmagent.agent.hide(true);
        });

        client.on('chat', async (username, message) => {
            if (!this.chatEnabled) {
                return;
            }
            let [,cvmagent] = this.getByUsername(username);
            if (!cvmagent) {
                return;
            }
            cvmagent.agent.speak(message);
            this.doAnimation(cvmagent, 'chat');
            let msgId = ++cvmagent.msgId;

            if (cvmagent.voice) {
                if (speechSynthesis.speaking) {
                    speechSynthesis.cancel();
                }
                let utterance = new SpeechSynthesisUtterance(message);
                utterance.addEventListener('end', () => {
                    if (msgId === cvmagent.msgId) {
                        cvmagent.agent.stopSpeaking();
                    }
                });
                utterance.voice = cvmagent.voice;
                speechSynthesis.speak(utterance);
            } else {
                setTimeout(() => {
                    if (msgId === cvmagent.msgId) {
                        cvmagent.agent.stopSpeaking();
                    }
                }, 5000);
            }

        });

        client.on('close', () => {
            this.removeAll();
        });
    }

    removeAll() {
        for (let a of this.agents.values()) {
            a.agent.hide(true);
        }
        this.agents.clear();
        this.chatEnabled = false;
    }

    speechSupported() {
        return (this.voices != null);
    }
}