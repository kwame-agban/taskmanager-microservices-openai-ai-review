package com.taskmanager.ai.review;

public record CodeReviewRequest(
  String fileName,
  String language,
  String code
) { }
