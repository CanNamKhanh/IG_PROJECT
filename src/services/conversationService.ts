import axiosInstance from "@/utils/axios";

//GET CONVERSATIONS
export const getConversations = async (accessToken: string) => {
  try {
    const res = await axiosInstance.get(`/api/messages/conversations`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//GET CONVERSATIONS

//Create or Get Conversation
export const handleCreateConversation = async (
  accessToken: string,
  userId: string,
) => {
  try {
    const res = await axiosInstance.post(
      `/api/messages/conversations`,
      {
        userId: userId,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//Create or Get Conversation

//Get Messages in Conversation
export const getMsgInConversation = async (
  conversationId: string,
  accessToken: string,
) => {
  try {
    const res = await axiosInstance.get(
      `/api/messages/conversations/${conversationId}/messages`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//Get Messages in Conversation

//Send Text Message
export const handleSendTextMsg = async (
  conversationId: string,
  content: string,
  recipientId: string,
  accessToken: string,
) => {
  try {
    const res = await axiosInstance.post(
      `/api/messages/messages`,
      {
        conversationId: conversationId,
        recipientId: recipientId,
        messageType: "text",
        content: content,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      },
    );
    if (!res) return;
    const data = res.data;
    return data;
  } catch (err) {
    console.log(err);
  }
};
//Send Text Message
