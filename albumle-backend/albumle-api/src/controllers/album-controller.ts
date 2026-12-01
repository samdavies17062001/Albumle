import type { Request, Response } from "express";
import AlbumControllerHelper from "@/controllers/helpers/album-controller-helper.js";
import { selectItems } from "@/utils/select-items.js";
import type { Album } from "@/objects/albumle/types/album.js";
import type { ReleaseGroup } from "@/objects/listenbrainz/release-group.js";
import type { DailyResponse } from "@/objects/albumle/responses/daily-response.js";

class AlbumController {
  public static async getDaily(_req: Request, res: Response) {
    const popularReleaseGroups = await AlbumControllerHelper.getPopularReleaseGroups();
    const options = popularReleaseGroups.map(
      (rg: ReleaseGroup): Album => ({
        artist_name: rg.artist_name,
        album_name: rg.release_group_name,
        caa_id: rg.caa_id,
        caa_release_mbid: rg.caa_release_mbid,
      }),
    );
    const answers = selectItems<Album>(options, 5);

    const response: DailyResponse<Album> = { answers, options };
    res.json(response);
  }
}

export default AlbumController;
