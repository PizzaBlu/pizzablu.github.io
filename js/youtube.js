export class YouTubeChannel {
    constructor(key, playlist) {
        this.key = key;
        this.playlist = playlist;
        this.base = "https://www.googleapis.com/youtube/v3/";
        this.recent = [];
    }

    async _request(endpoint, params = {}) {
        const url = new URL(this.base + endpoint);

        url.search = new URLSearchParams({
            ...params,
            key: this.key
        });

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "YouTube API error");
        }

        return data;
    }

    async getRecentVideos(count = 3) {
        const data = await this._request("playlistItems", {
            part: "snippet",
            playlistId: this.playlist,
            maxResults: Math.min(count, 50)
        });

        return this.recent = data.items.map(item => {
            const video = item.snippet;
            const id = video.resourceId.videoId;

            return {
                id,
                title: video.title,
                description: video.description,
                publishedAt: video.publishedAt,
                url: `https://www.youtube.com/watch?v=${id}`,
                thumbnail: this.thumbnailUrl(id)
            };
        });
    }

    thumbnailUrl(id, quality = "maxresdefault") {
        return `https://img.youtube.com/vi/${id}/${quality}.jpg`;
    }


    async updateCard(id, n) {
        if (n >= this.recent.length) {
            await this.getRecentVideos(n + 1);
        }

        const video = this.recent[n];

        if (!video) {
            throw new Error("Unable to fetch video");
        }

        const a = document.getElementById(id);
        const img = document.getElementById(`${id}-img`);
        const div = document.getElementById(`${id}-title`);

        if (a) a.href = video.url;
        if (img) img.src = video.thumbnail;
        if (div) div.textContent = video.title;

        return video;
    }
}
