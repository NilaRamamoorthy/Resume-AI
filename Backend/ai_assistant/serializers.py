from rest_framework import serializers


class SummaryGenerationSerializer(serializers.Serializer):
    target_role = serializers.CharField()
    experience_years = serializers.CharField()
    skills = serializers.CharField()
    strengths = serializers.CharField()

class BulletImproverSerializer(serializers.Serializer):
    text = serializers.CharField()

class AssistantQuestionSerializer(serializers.Serializer):
    question = serializers.CharField()

class CoverLetterGenerationSerializer(serializers.Serializer):
    resume_id = serializers.IntegerField()
    job_id = serializers.IntegerField()