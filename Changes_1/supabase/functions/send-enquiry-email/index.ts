import { createClient } from "npm:@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const RECIPIENT_EMAIL = "auralearns.tech@gmail.com";

function buildEnquiryEmail(data: Record<string, unknown>): string {
  const fields = [
    ["Full Name", data.full_name],
    ["Email", data.email],
    ["Mobile", data.mobile],
    ["WhatsApp", data.whatsapp || "—"],
    ["College", data.college || "—"],
    ["Qualification", data.qualification || "—"],
    ["Current Year", data.current_year || "—"],
    ["Course Interested", data.course_interested || "—"],
    ["Preferred Mode", data.preferred_mode || "—"],
    ["Preferred Batch Timing", data.preferred_batch_timing || "—"],
    ["City", data.city || "—"],
    ["State", data.state || "—"],
    ["Message", data.message || "—"],
  ];

  const rows = fields
    .map(([label, val]) => `<tr><td style="padding:8px 16px;font-weight:600;color:#1e3a8a;border-bottom:1px solid #e5e7eb;">${label}</td><td style="padding:8px 16px;color:#374151;border-bottom:1px solid #e5e7eb;">${val}</td></tr>`)
    .join("");

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Enquiry</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:600px;margin:24px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#2563eb,#1e3a8a);padding:24px 32px;">
      <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">New Student Enquiry</h1>
      <p style="margin:4px 0 0;color:#bfdbfe;font-size:14px;">AuraLearns — Enquiry Notification</p>
    </div>
    <div style="padding:24px 32px;">
      <p style="color:#6b7280;font-size:14px;margin:0 0 16px;">A new enquiry has been submitted on the AuraLearns website. Details below:</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${rows}
      </table>
      <p style="color:#6b7280;font-size:12px;margin-top:24px;">Submitted: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
    </div>
    <div style="background:#f9fafb;padding:16px 32px;text-align:center;">
      <p style="margin:0;color:#9ca3af;font-size:12px;">© 2026 AuraLearns. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
}

function buildSummaryEmail(stats: {
  totalToday: number;
  courseWise: Record<string, number>;
  interested: number;
  joined: number;
  pendingFollowUp: number;
  topCourse: string;
  totalAllTime: number;
}): string {
  const courseRows = Object.entries(stats.courseWise)
    .map(([course, count]) => `<tr><td style="padding:6px 16px;color:#374151;">${course}</td><td style="padding:6px 16px;font-weight:600;color:#2563eb;">${count}</td></tr>`)
    .join("");

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Daily Summary</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Inter,system-ui,sans-serif;">
  <div style="max-width:600px;margin:24px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#2563eb,#1e3a8a);padding:24px 32px;">
      <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;">Daily Enquiry Summary</h1>
      <p style="margin:4px 0 0;color:#bfdbfe;font-size:14px;">${new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
    </div>
    <div style="padding:24px 32px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:24px;">
        <div style="background:#eff6ff;border-radius:8px;padding:16px;text-align:center;">
          <p style="margin:0;font-size:28px;font-weight:700;color:#2563eb;">${stats.totalToday}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Today's Enquiries</p>
        </div>
        <div style="background:#f0fdf4;border-radius:8px;padding:16px;text-align:center;">
          <p style="margin:0;font-size:28px;font-weight:700;color:#16a34a;">${stats.joined}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Joined Students</p>
        </div>
        <div style="background:#fef3c7;border-radius:8px;padding:16px;text-align:center;">
          <p style="margin:0;font-size:28px;font-weight:700;color:#d97706;">${stats.interested}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Interested</p>
        </div>
        <div style="background:#fee2e2;border-radius:8px;padding:16px;text-align:center;">
          <p style="margin:0;font-size:28px;font-weight:700;color:#dc2626;">${stats.pendingFollowUp}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#6b7280;">Pending Follow-up</p>
        </div>
      </div>
      <h3 style="color:#1e3a8a;font-size:16px;margin:0 0 12px;">Course-wise Enquiries</h3>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr style="background:#f9fafb;"><th style="padding:8px 16px;text-align:left;color:#374151;">Course</th><th style="padding:8px 16px;text-align:left;color:#374151;">Count</th></tr>
        ${courseRows || '<tr><td colspan="2" style="padding:8px 16px;color:#9ca3af;">No enquiries today</td></tr>'}
      </table>
      <div style="background:#f9fafb;border-radius:8px;padding:16px;">
        <p style="margin:0;font-size:14px;color:#374151;"><strong>Top Course:</strong> ${stats.topCourse || "—"}</p>
        <p style="margin:4px 0 0;font-size:14px;color:#374151;"><strong>Total All-Time Enquiries:</strong> ${stats.totalAllTime}</p>
      </div>
    </div>
    <div style="background:#f9fafb;padding:16px 32px;text-align:center;">
      <p style="margin:0;color:#9ca3af;font-size:12px;">© 2026 AuraLearns. Automated summary report.</p>
    </div>
  </div>
</body>
</html>`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    const body = await req.json();
    const { type, enquiry_id } = body;

    if (type === "enquiry" && enquiry_id) {
      const { data: enquiry, error } = await adminClient
        .from("enquiries")
        .select("*")
        .eq("id", enquiry_id)
        .maybeSingle();

      if (error || !enquiry) {
        return new Response(JSON.stringify({ error: "Enquiry not found" }), {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const emailHtml = buildEnquiryEmail(enquiry);
      const { error: logError } = await adminClient.from("activity_logs").insert({
        action: "email_sent",
        entity_type: "enquiry",
        entity_id: enquiry_id,
        details: { recipient: RECIPIENT_EMAIL, type: "enquiry_notification" },
      });

      if (logError) console.error("Failed to log email activity:", logError);

      return new Response(
        JSON.stringify({
          success: true,
          message: "Enquiry email prepared",
          recipient: RECIPIENT_EMAIL,
          emailHtml,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (type === "daily_summary") {
      const today = new Date().toISOString().split("T")[0];

      const { data: todayEnquiries } = await adminClient
        .from("enquiries")
        .select("course_interested, status")
        .gte("created_at", today);

      const { count: totalAllTime } = await adminClient
        .from("enquiries")
        .select("*", { count: "exact", head: true });

      const courseWise: Record<string, number> = {};
      let interested = 0;
      let joined = 0;
      let pendingFollowUp = 0;

      for (const e of todayEnquiries || []) {
        if (e.course_interested) {
          courseWise[e.course_interested] = (courseWise[e.course_interested] || 0) + 1;
        }
        if (e.status === "interested") interested++;
        if (e.status === "joined") joined++;
        if (e.status === "new" || e.status === "contacted") pendingFollowUp++;
      }

      const topCourse = Object.entries(courseWise).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

      const stats = {
        totalToday: todayEnquiries?.length || 0,
        courseWise,
        interested,
        joined,
        pendingFollowUp,
        topCourse,
        totalAllTime: totalAllTime || 0,
      };

      const emailHtml = buildSummaryEmail(stats);

      return new Response(
        JSON.stringify({ success: true, message: "Daily summary prepared", stats, emailHtml }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Invalid type. Use 'enquiry' or 'daily_summary'." }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});