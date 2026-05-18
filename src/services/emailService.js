import emailjs from "@emailjs/browser";

const SERVICE_ID =
  "service_lm0x1xf";

const TEMPLATE_ID =
  "template_1om47hs";

const PUBLIC_KEY =
  "5ZbUp7uDoXCpuieFv";

export const sendWorkflowEmail =
  async (

    to_name,
    goal_title,
    message

  ) => {

    try {

      await emailjs.send(

        SERVICE_ID,

        TEMPLATE_ID,

        {

          to_name,

          goal_title,

          message

        },

        PUBLIC_KEY

      );

      console.log(
        "Email sent"
      );

    }

    catch (error) {

      console.log(error);

    }
  };