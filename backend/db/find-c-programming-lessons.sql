-- Query to find all C Programming lesson IDs
-- Run this in your database to see the actual lesson IDs

SELECT 
  l.id as lesson_id,
  l.title as lesson_title,
  l.order as lesson_order,
  u.title as unit_title,
  u.order as unit_order,
  c.title as course_title
FROM lessons l
JOIN units u ON l."unitId" = u.id
JOIN courses c ON u."courseId" = c.id
WHERE c.title = 'C Programming'
ORDER BY u.order, l.order;
