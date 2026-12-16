export function validate(schema, source = "body") {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[source]);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    if (source === "body") {
      req.body = parsed.data;
    } else if (req[source] && typeof req[source] === "object") {
      Object.assign(req[source], parsed.data);
    }
    return next();
  };
}
