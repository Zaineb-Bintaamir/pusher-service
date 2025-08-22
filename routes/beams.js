// routes/beams.js
import { Router } from "express";
import Beams from "@pusher/push-notifications-server";
const router = Router();

const beamsClient = new Beams({
  instanceId: "43580685-ad73-49e8-9ff0-208a79952a69",
  secretKey: "D736F59CE7C280CDEF5ED903DC5E47D7A632E28427DD0CCA03971C991FCF7430",
});

// Auth endpoint hit by the Flutter SDK during setUserId()
router.get("/beams/auth", async (req, res) => {
  try {
    console.log("1");

    // Example: in production, verify JWT or session here
    const userId = req.query.user_id; // Or derive from auth middleware
    if (!userId) return res.status(400).json({ error: "missing user_id" });
    console.log(userId);
    // Generate Beams token for this user
    const token = beamsClient.generateToken(userId);
    console.log(token);
    return res.json(token);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "internal" });
  }
});

// Publish to a specific user
router.post("/beams/publish", async (req, res) => {
  const { userId } = req.body;

  // Hardcoded notification details
  const title = "New Message";
  const body = "You have received a new notification!";
  const data = { type: "chat", screen: "inbox" };

  try {
    const result = await beamsClient.publishToUsers([userId], {
      apns: {
        aps: {
          alert: {
            title,
            body,
          },
        },
        data,
      },
      fcm: {
        notification: {
          title,
          body,
        },
        data,
      },
    });

    res.json(result);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "publish_failed" });
  }
});

export default router;
