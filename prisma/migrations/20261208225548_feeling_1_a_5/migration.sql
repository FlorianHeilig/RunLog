ALTER TABLE "runs" DROP CONSTRAINT "runs_feeling_range";

ALTER TABLE "runs"
ADD CONSTRAINT "runs_feeling_range" CHECK ("feeling" BETWEEN 1 AND 10);