const validate = (schema, target = "body") => {
  return (req, res, next) => {
    const { error } = schema.validate(req[target], { abortEarly: false });

    if (error) {
      const messages = error.details.map((e) => e.message);

      return res.status(400).json({
        success: false,
        errors: messages,
      });
    }
    next();
  };
};

export { validate };
